
import type {
  RegisterInput,
  LoginInput,
  AuthResponse,
  CurrentUserResponse,
  LogoutResponse,
  ApiErrorResponse,
  ValidationError,
} from "../types/auth";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export class ApiError extends Error {
  public readonly status: number;
  public readonly errors: ValidationError[];

  constructor(
    message: string,
    status: number,
    errors: ValidationError[] = []
  ) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: "include",
      signal: options.signal ?? AbortSignal.timeout(10000),
    });
  } catch {
    throw new ApiError(
      "Unable to connect to the server. Please try again.",
      0
    );
  }

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response
      .json()
      .catch(() => ({
        message: "An unexpected error occurred.",
      }));

    throw new ApiError(
      errorData.message || "Request failed.",
      response.status,
      errorData.errors || []
    );
  }

  return (await response.json()) as T;
}

export const authService = {
  register(input: RegisterInput): Promise<AuthResponse> {
    return apiRequest<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  login(input: LoginInput): Promise<AuthResponse> {
    return apiRequest<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  logout(): Promise<LogoutResponse> {
    return apiRequest<LogoutResponse>("/api/auth/logout", {
      method: "POST",
    });
  },

  getCurrentUser(): Promise<CurrentUserResponse> {
    return apiRequest<CurrentUserResponse>("/api/auth/me", {
      method: "GET",
    });
  },
};
