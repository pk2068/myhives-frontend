import {
  useCallback,
  type ReactNode,
} from "react";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { AuthContext } from "../../features/auth/context/authContext";

import type {
  AuthContextValue,
  AuthStatus,
} from "../../features/auth/context/authContext";

import { ApiError } from "../../shared/api/apiError";
import { authService } from "../../features/auth/services/authService";

interface AuthProviderProps {
  children: ReactNode;
}

const CURRENT_USER_QUERY_KEY = ["auth", "current-user"] as const;

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();

  const currentUserQuery = useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: authService.getCurrentUser,

    staleTime: 5 * 60 * 1000,

    retry: (failureCount, error) => {
      if (error instanceof ApiError) {
        return error.status >= 500 && failureCount < 1;
      }

      return failureCount < 1;
    },
  });

  const loginMutation = useMutation({
    mutationFn: authService.login,

    onSuccess: (user) => {
      queryClient.setQueryData(CURRENT_USER_QUERY_KEY, user);
    },
  });

  const registerMutation = useMutation({
    mutationFn: authService.register,
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,

    onSettled: () => {
      queryClient.setQueryData(CURRENT_USER_QUERY_KEY, null);
    },
  });

  // Extract mutateAsync methods for stable callback dependencies.
  const { mutateAsync: loginAsync } = loginMutation;
  const { mutateAsync: registerAsync } = registerMutation;
  const { mutateAsync: logoutAsync } = logoutMutation;

  const login = useCallback(
    async (credentials: Parameters<typeof loginAsync>[0]): Promise<void> => {
      await loginAsync(credentials);
    },
    [loginAsync],
  );

  const register = useCallback(
    (credentials: Parameters<typeof registerAsync>[0]) => {
      return registerAsync(credentials);
    },
    [registerAsync],
  );

  const logout = useCallback(async (): Promise<void> => {
    await logoutAsync();
  }, [logoutAsync]);

  const user = currentUserQuery.data ?? null;

  const status: AuthStatus = currentUserQuery.isPending
    ? "loading"
    : currentUserQuery.data !== undefined
      ? user
        ? "authenticated"
        : "unauthenticated"
      : "error";

  const value: AuthContextValue = {
    user,
    status,
    isAuthenticated: status === "authenticated",
    error: currentUserQuery.error ?? null,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}