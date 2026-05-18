import { AxiosError } from "axios";

import { configuredBaseURL } from "../services/api";

type ApiErrorResponse = {
  message?: string | string[];
  error?: string;
};

const normalizeMessage = (message?: string | string[]) => {
  if (Array.isArray(message)) {
    return message.join("\n");
  }

  return message;
};

export const getErrorMessage = (error: unknown, fallback: string) => {
  if (error instanceof AxiosError) {
    const localhostHint =
      configuredBaseURL.includes("localhost") || configuredBaseURL.includes("127.0.0.1")
        ? " Сейчас указан localhost. На телефоне нужен локальный IP компьютера, например http://192.168.1.10:3000."
        : "";

    if (error.message === "Network Error") {
      return `Не удаётся подключиться к серверу. Проверьте, что backend запущен и EXPO_PUBLIC_API_BASE_URL доступен: ${configuredBaseURL}.${localhostHint}`;
    }

    if (
      error.code === "ECONNABORTED" ||
      error.message.toLowerCase().includes("timeout")
    ) {
      return `Сервер не ответил за 15 секунд. Проверьте, что backend запущен и доступен по адресу ${configuredBaseURL}. Если вы недавно меняли .env, полностью перезапустите Expo.${localhostHint}`;
    }

    const data = error.response?.data as ApiErrorResponse | undefined;
    return normalizeMessage(data?.message) ?? data?.error ?? error.message ?? fallback;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};
