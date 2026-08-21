import { describe, expect, it } from "vitest";

const origin = process.env.VITE_PUBLIC_SITE_ORIGIN;
// This is an external smoke test. It must be explicitly requested so a
// transient network/TLS failure never masks deterministic project tests.
const runIfConfigured = origin && process.env.RUN_LIVE_TESTS === "true" ? it : it.skip;

describe("public site origin", () => {
  runIfConfigured("responde no endereço público configurado", async () => {
    const response = await fetch(new URL("/", origin));

    expect(response.ok).toBe(true);
  });
});
