import { createApiError } from "./apiError";

//centralna komunikacija z backendom.

/* apiClient.ts bo odgovoren za:
1. Sestavljanje URL-jev na podlagi VITE_API_BASE_URL.
2. Pošiljanje HTTP zahtev.
3. Samodejno dodajanje Authorization: Bearer ..., kadar je access token na voljo.
4. Pošiljanje cookies z credentials: "include".
5. Nastavitev Content-Type za JSON zahteve.
6. Pretvorbo JSON odgovorov v TypeScript generični tip.
7. Predajo HTTP napak centralizirani obravnavi v apiError.ts./ */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    "VITE_API_BASE_URL is not defined. Check your environment configuration.",
  );
}

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  accessToken?: string | null;
}

export async function apiClient<TResponse>(
  endpoint: string,
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  const {
    body,
    accessToken,
    headers: customHeaders,
    ...requestOptions
  } = options;

  const headers = new Headers(customHeaders);

  if (body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const response = await fetch(`${API_BASE_URL}${normalizedEndpoint}`, {
    ...requestOptions,
    headers,
    credentials: "include",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw await createApiError(response);
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
}
