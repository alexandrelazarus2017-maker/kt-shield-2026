import { describe, expect, it } from "vitest";

const token = process.env.MERCADO_PAGO_TEST_ACCESS_TOKEN;
const runIfConfigured = token && process.env.RUN_MERCADO_PAGO_LIVE_TESTS === "true" ? it : it.skip;

describe("Mercado Pago test credential", () => {
  runIfConfigured("authenticates only against the lightweight profile endpoint", async () => {
    const response = await fetch("https://api.mercadopago.com/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    });

    expect(response.status).toBe(200);
    const payload = await response.json() as { id?: unknown };
    expect(typeof payload.id).toBe("number");
  }, 20_000);
});
