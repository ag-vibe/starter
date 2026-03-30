import { describe, expect, it } from "vite-plus/test";

import { getApiBaseUrl, getDefaultApiBaseUrl, setApiBaseUrl } from "@/lib/api-base-url";

const DEFAULT_API_BASE_URL = "https://allinone.wibus.ren/api/v1";

describe("api base url helpers", () => {
  it("falls back to the default base url outside the browser", () => {
    expect(getApiBaseUrl()).toBe(DEFAULT_API_BASE_URL);
    expect(getDefaultApiBaseUrl()).toBe(DEFAULT_API_BASE_URL);
  });

  it("returns the configured default helper value outside the browser", () => {
    expect(getApiBaseUrl()).toBe(DEFAULT_API_BASE_URL);
  });

  it("ignores writes when no browser storage is available", () => {
    expect(() => setApiBaseUrl(" https://example.com/api ")).not.toThrow();
    expect(getApiBaseUrl()).toBe(DEFAULT_API_BASE_URL);
  });
});
