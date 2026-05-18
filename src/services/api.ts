import axios from "axios";
import { Platform } from "react-native";

import { getToken, removeToken } from "../storage/tokenStorage";

const rawBaseURL =
  process.env.EXPO_PUBLIC_API_URL?.trim() ??
  process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

if (!rawBaseURL) {
  throw new Error("Не задан адрес API. Укажите EXPO_PUBLIC_API_BASE_URL");
}

const resolveBaseURL = (input: string) => {
  const normalized = input.replace(/\/+$/, "");

  if (Platform.OS !== "android") {
    return normalized;
  }

  return normalized
    .replace("://localhost", "://10.0.2.2")
    .replace("://127.0.0.1", "://10.0.2.2");
};

export const baseURL = resolveBaseURL(rawBaseURL);
export const configuredBaseURL = rawBaseURL.replace(/\/+$/, "");

let unauthorizedHandler: (() => void | Promise<void>) | null = null;

export const setUnauthorizedHandler = (handler: (() => void | Promise<void>) | null) => {
  unauthorizedHandler = handler;
};

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await removeToken();
      await unauthorizedHandler?.();
    }

    return Promise.reject(error);
  },
);
