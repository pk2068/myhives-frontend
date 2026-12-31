import type {
  GetMeResponse,
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  RefreshTokenResponse,
  RegisterRequest,
  RegisterResponse,
} from "myhives-contracts";

import { apiClient } from "../../../shared/api/apiClient";

const AUTH_ENDPOINT = "/auth";

export const authApi = {
  register(credentials: RegisterRequest): Promise<RegisterResponse> {
    return apiClient<RegisterResponse>(`${AUTH_ENDPOINT}/register`, {
      method: "POST",
      body: credentials,
    });
  },

  login(credentials: LoginRequest): Promise<LoginResponse> {
    return apiClient<LoginResponse>(`${AUTH_ENDPOINT}/login`, {
      method: "POST",
      body: credentials,
    });
  },

  refreshToken(): Promise<RefreshTokenResponse> {
    return apiClient<RefreshTokenResponse>(`${AUTH_ENDPOINT}/refresh-token`, {
      method: "POST",
    });
  },

  logout(): Promise<LogoutResponse> {
    return apiClient<LogoutResponse>(`${AUTH_ENDPOINT}/logout`, {
      method: "POST",
    });
  },

  getMe(accessToken: string): Promise<GetMeResponse> {
    return apiClient<GetMeResponse>(`${AUTH_ENDPOINT}/me`, {
      method: "GET",
      accessToken,
    });
  },
};
