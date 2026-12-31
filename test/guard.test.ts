import { describe, expect, it, vi } from "vitest";
import { createGuard } from "../src/guard.js";

describe("createGuard", () => {
  it("allows authenticated users", async () => {
    const guard = createGuard({
      isAuthenticated: () => true,
      redirectTo: "/login",
    });

    await expect(guard("/dashboard")).resolves.toEqual({ allowed: true });
  });

  it("redirects unauthenticated users", async () => {
    const guard = createGuard({
      isAuthenticated: () => false,
      redirectTo: "/login",
    });

    await expect(guard("/dashboard")).resolves.toEqual({
      allowed: false,
      redirectTo: "/login",
    });
  });

  it("supports asynchronous authentication", async () => {
    const guard = createGuard({
      isAuthenticated: async () => true,
      redirectTo: "/login",
    });

    await expect(guard("/dashboard")).resolves.toEqual({ allowed: true });
  });

  it("allows the redirect path", async () => {
    const isAuthenticated = vi.fn(() => false);
    const guard = createGuard({ isAuthenticated, redirectTo: "/login" });

    await expect(guard("/login")).resolves.toEqual({ allowed: true });
    expect(isAuthenticated).not.toHaveBeenCalled();
  });

  it("requires a redirect path", () => {
    expect(() =>
      createGuard({
        isAuthenticated: () => false,
        redirectTo: "",
      }),
    ).toThrow("redirectTo is required");
  });
});
