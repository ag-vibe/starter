import type { InterceptableClient } from "@ag-vibe/auth";
import { auth, ensureValidAccessToken } from "@/lib/auth";
import { getApiBaseUrl } from "@/lib/api-base-url";

export function installAuthInterceptors(...clients: InterceptableClient[]): void {
  auth.applyTo(clients);
}

export const createClientConfig = (config: Record<string, unknown>) => ({
  ...config,
  baseUrl: getApiBaseUrl(),
  auth: async (scheme: { scheme: string }) => {
    if (scheme.scheme === "bearer") {
      return (await ensureValidAccessToken()) ?? undefined;
    }

    return undefined;
  },
});
