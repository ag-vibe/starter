import { FetchError, ofetch } from "ofetch";
import { getApiBaseUrl } from "@/lib/api-base-url";

export interface AuthPayload {
  name: string;
  password: string;
}

export interface Credentials {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}

export async function signIn(body: AuthPayload): Promise<Credentials> {
  return ofetch<Credentials>(`${getApiBaseUrl()}/auth/sign-in`, {
    method: "POST",
    body,
  });
}

export async function signUp(body: AuthPayload): Promise<Credentials> {
  return ofetch<Credentials>(`${getApiBaseUrl()}/auth/sign-up`, {
    method: "POST",
    body,
  });
}

export function getAuthErrorMessage(error: unknown, mode: "sign-in" | "sign-up"): string {
  if (error instanceof FetchError && error.response != null) {
    if (mode === "sign-in" && error.response.status === 401) {
      return "Invalid credentials.";
    }

    if (mode === "sign-up" && error.response.status === 409) {
      return "Username already exists.";
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Request failed.";
}
