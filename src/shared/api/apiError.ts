export interface ApiErrorResponse {
  success?: false;
  message?: string;
  stack?: unknown;
  data?: unknown;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly data: unknown;

  constructor(message: string, status: number, data: unknown = null) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.data = data;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export async function createApiError(response: Response): Promise<ApiError> {
  let errorResponse: ApiErrorResponse | null = null;

  try {
    const responseBody: unknown = await response.json();

    if (
      typeof responseBody === "object" &&
      responseBody !== null &&
      !Array.isArray(responseBody)
    ) {
      errorResponse = responseBody as ApiErrorResponse;
    }
  } catch {
    // The response body was not valid JSON.
  }

  const message =
    typeof errorResponse?.message === "string" &&
    errorResponse.message.trim().length > 0
      ? errorResponse.message
      : response.statusText || "An unexpected API error occurred.";

  return new ApiError(message, response.status, errorResponse?.data ?? null);
}
