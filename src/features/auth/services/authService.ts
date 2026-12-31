import type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
} from "myhives-contracts";

import { ApiError } from "../../../shared/api/apiError";
import { authApi } from "../api/authApi";

// Access token exists only in application memory.
let accessToken: string | null = null;

// Prevent multiple simultaneous refresh requests.
let refreshPromise: Promise<AuthUser | null> | null = null;

async function login(credentials: LoginRequest): Promise<AuthUser> {
  const response = await authApi.login(credentials);

  accessToken = response.accessToken;

  return response.user;
}

async function register(
  credentials: RegisterRequest,
): Promise<RegisterResponse> {
  return authApi.register(credentials);
}

async function refreshSession(): Promise<AuthUser | null> {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = authApi
    .refreshToken()
    .then((response) => {
      accessToken = response.accessToken;

      return response.user;
    })
    .catch((error: unknown) => {
      accessToken = null;

      if (
        error instanceof ApiError &&
        (error.status === 401 || error.status === 403)
      ) {
        return null;
      }

      throw error;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

async function getCurrentUser(): Promise<AuthUser | null> {
  // On application startup there is no access token in memory.
  // Try restoring the session through the HTTP-only refresh cookie.
  if (!accessToken) {
    return refreshSession();
  }

  try {
    const response = await authApi.getMe(accessToken);

    return response.user;
  } catch (error: unknown) {
    if (error instanceof ApiError && error.status === 401) {
      return refreshSession();
    }

    throw error;
  }
}

async function logout(): Promise<void> {
  try {
    await authApi.logout();
  } finally {
    // Clear the in-memory token even if the API request fails.
    accessToken = null;
  }
}

function getAccessToken(): string | null {
  return accessToken;
}

export const authService = {
  login,
  register,
  refreshSession,
  getCurrentUser,
  logout,
  getAccessToken,
};
