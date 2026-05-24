import { getErrorMessage } from "../utils/errors";
import { saveToken } from "../storage/tokenStorage";
import { api } from "./api";

export type AuthCredentials = {
  phone: string;
  password: string;
  code?: string;
  fullName?: string;
};

export type User = {
  id: number;
  phone: string;
  fullName: string;
  photoUrl: string | null;
  balance: number;
  isVerified: boolean;
};

export type UpdateProfilePayload = {
  fullName: string;
  photoUrl?: string | null;
  password?: string;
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
  fullName?: string;
  photoUrl?: string | null;
  balance?: number;
  isVerified?: boolean;
  data?: {
    user?: User;
    id?: number;
    phone?: string;
    fullName?: string;
    photoUrl?: string | null;
    balance?: number;
    isVerified?: boolean;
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
    return {
      id: user.id,
      phone: user.phone,
      fullName: user.fullName ?? "",
      photoUrl: user.photoUrl ?? null,
      balance: user.balance ?? 0,
      isVerified: user.isVerified ?? false,
    };
  }

  if (normalized.id && normalized.phone) {
    return {
      id: normalized.id,
      phone: normalized.phone,
      fullName: normalized.fullName ?? "",
      photoUrl: normalized.photoUrl ?? null,
      balance: normalized.balance ?? 0,
      isVerified: normalized.isVerified ?? false,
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

export const updateProfile = async (payload: UpdateProfilePayload) => {
  try {
    const response = await api.put<MeResponse>("/auth/me", payload);
    return normalizeUser(response.data);
  } catch (error) {
    throw new Error(getErrorMessage(error, "Не удалось сохранить профиль"));
  }
};
