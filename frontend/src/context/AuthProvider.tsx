
import {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { authService, ApiError } from "../services/auth.service";
import type {
  User,
  LoginInput,
  RegisterInput,
  AuthContextValue,
} from "../types/auth";

interface AuthProviderProps {
  children: ReactNode;
}

function getSessionError(error: unknown): string {
  if (error instanceof ApiError && error.status === 0) {
    return "CareerTrack is temporarily unable to connect to the server. Please check your connection and try again.";
  }

  return "CareerTrack was unable to verify your session. Please try again.";
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [sessionAttempt, setSessionAttempt] = useState(0);

  const retrySession = useCallback((): void => {
    setIsLoading(true);
    setSessionError(null);
    setSessionAttempt((previous) => previous + 1);
  }, []);

  const refreshUser = useCallback(async (): Promise<void> => {
    try {
      const response = await authService.getCurrentUser();

      setUser(response.user);
      setSessionError(null);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setUser(null);
        setSessionError(null);
        return;
      }

      setSessionError(getSessionError(error));
      throw error;
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      try {
        const response = await authService.getCurrentUser();

        if (!active) return;

        setUser(response.user);
        setSessionError(null);
      } catch (error) {
        if (!active) return;

        if (error instanceof ApiError && error.status === 401) {
          setUser(null);
          setSessionError(null);
        } else {
          setSessionError(getSessionError(error));
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void initializeAuth();

    return () => {
      active = false;
    };
  }, [sessionAttempt]);

  const login = useCallback(async (input: LoginInput): Promise<void> => {
    const response = await authService.login(input);

    setUser(response.user);
    setSessionError(null);
  }, []);

  const register = useCallback(
    async (input: RegisterInput): Promise<void> => {
      const response = await authService.register(input);

      setUser(response.user);
      setSessionError(null);
    },
    [],
  );

  const logout = useCallback(async (): Promise<void> => {
    await authService.logout();

    setUser(null);
    setSessionError(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null && sessionError === null,
      isLoading,
      sessionError,
      login,
      register,
      logout,
      refreshUser,
      retrySession,
    }),
    [
      user,
      isLoading,
      sessionError,
      login,
      register,
      logout,
      refreshUser,
      retrySession,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
