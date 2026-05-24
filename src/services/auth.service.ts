import { getErrorMessage } from "../utils/errors";
import { saveToken } from "../storage/tokenStorage";
import { api } from "./api";

export type AuthCredentials = {
  phone: string;
  password: string;
  code?: string;
};

export type User = {
  id: number;
  phone: string;
};

type TokenContainer = {
  token?: string;
  accessToken?: string;
  jwt?: string;
};

export type AuthResponse = TokenContainer & {
  user?: User;
  data?: TokenContainer & {
    user?: User;
  };
};

export type MeResponse = {
  user?: User;
  id?: number;
  phone?: string;
  data?: {
    user?: User;
    id?: number;
    phone?: string;
  };
};

const extractToken = (payload: TokenContainer) => {
  const token = payload.token ?? payload.accessToken ?? payload.jwt;

  if (!token) {
    throw new Error("Сервер не вернул токен авторизации");
  }

  return token;
};

const normalizeAuthResponse = (payload: AuthResponse) => payload.data ?? payload;

const normalizeMeResponse = (payload: MeResponse) => payload.data ?? payload;

const normalizeUser = (payload: MeResponse): User => {
  const normalized = normalizeMeResponse(payload);
  const user = normalized.user;

  if (user?.id && user.phone) {
    return user;
  }

  if (normalized.id && normalized.phone) {
    return {
      id: normalized.id,
      phone: normalized.phone,
    };
  }

  throw new Error("Не удалось получить данные пользователя");
};

export const login = async (payload: AuthCredentials) => {
  try {
    const response = await api.post<AuthResponse>("/auth/login", payload);
    const normalized = normalizeAuthResponse(response.data);
    const token = extractToken(normalized);
    const user = normalizeUser(normalized);

    await saveToken(token);

    return { token, user };
  } catch (error) {
    throw new Error(getErrorMessage(error, "Не удалось выполнить вход"));
  }
};

export const register = async (payload: AuthCredentials) => {
  try {
    const response = await api.post<AuthResponse>("/auth/register", payload);
    const normalized = normalizeAuthResponse(response.data);
    const token = extractToken(normalized);
    const user = normalizeUser(normalized);

    await saveToken(token);

    return { token, user };
  } catch (error) {
    throw new Error(getErrorMessage(error, "Не удалось завершить регистрацию"));
  }
};

export const resetPassword = async (payload: AuthCredentials) => {
  try {
    const response = await api.post<AuthResponse>("/auth/reset-password", payload);
    const normalized = normalizeAuthResponse(response.data);
    const token = extractToken(normalized);
    const user = normalizeUser(normalized);

    await saveToken(token);

    return { token, user };
  } catch (error) {
    throw new Error(getErrorMessage(error, "Не удалось восстановить пароль"));
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await api.get<MeResponse>("/auth/me");
    return normalizeUser(response.data);
  } catch (error) {
    throw new Error(getErrorMessage(error, "Сессия недействительна"));
  }
};
