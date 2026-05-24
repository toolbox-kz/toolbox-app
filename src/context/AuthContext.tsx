import { PropsWithChildren, createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  getCurrentUser,
  login,
  register,
  resetPassword,
  updateProfile,
  type UpdateProfilePayload,
} from "../services/auth.service";
import { setUnauthorizedHandler } from "../services/api";
import { getToken, removeToken } from "../storage/tokenStorage";

type LoginPayload = {
  phone: string;
  password: string;
  code?: string;
  fullName?: string;
};

type User = {
  id: number;
  phone: string;
  fullName: string;
  photoUrl: string | null;
  balance: number;
  isVerified: boolean;
};

type AuthContextValue = {
  isLoading: boolean;
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  signIn: (payload: LoginPayload) => Promise<void>;
  signUp: (payload: LoginPayload) => Promise<void>;
  resetPassword: (payload: LoginPayload) => Promise<void>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUnauthorizedHandler(async () => {
      setToken(null);
      setUser(null);
    });

    return () => setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      const savedToken = await getToken();

      if (!savedToken) {
        setToken(null);
        setUser(null);
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();
        setToken(savedToken);
        setUser(currentUser);
      } catch {
        await removeToken();
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    void restoreSession();
  }, []);
  const value = useMemo<AuthContextValue>(
    () => ({
      isLoading,
      token,
      user,
      isAuthenticated: Boolean(token && user),
      signIn: async (payload) => {
        const session = await login(payload);
        setToken(session.token);
        setUser(session.user);
      },
      signUp: async (payload) => {
        const session = await register(payload);
        setToken(session.token);
        setUser(session.user);
      },
      resetPassword: async (payload) => {
        const session = await resetPassword(payload);
        setToken(session.token);
        setUser(session.user);
      },
      updateProfile: async (payload) => {
        const updatedUser = await updateProfile(payload);
        setUser(updatedUser);
      },
      signOut: async () => {
        await removeToken();
        setToken(null);
        setUser(null);
      },
    }),
    [isLoading, token, user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
