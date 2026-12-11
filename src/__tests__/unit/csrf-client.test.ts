// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { csrfHeaders, readCsrfToken } from "@/lib/security/csrf-client";

const TOKEN = "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6";

afterEach(() => {
  // jsdom keeps cookies across tests in a file — clear the relevant name.
  document.cookie = "shribhuti-csrf-token=; expires=Thu, 01 Jan 1970 00:00:00 GMT";
});

describe("csrf-client — the double-submit echo", () => {
  it("returns null when the cookie is absent", () => {
    expect(readCsrfToken()).toBeNull();
    expect(csrfHeaders()).toEqual({});
  });

  it("reads the token from the JS-readable cookie", () => {
    document.cookie = `shribhuti-csrf-token=${TOKEN}`;
    expect(readCsrfToken()).toBe(TOKEN);
    expect(csrfHeaders()).toEqual({ "x-csrf-token": TOKEN });
  });

  it("rejects tokens below the server-side minimum length", () => {
    document.cookie = "shribhuti-csrf-token=short";
    expect(readCsrfToken()).toBeNull();
  });
});
