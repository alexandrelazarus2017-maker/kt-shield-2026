import { describe, expect, it } from "vitest";

const token = process.env.MERCADO_PAGO_TEST_ACCESS_TOKEN;
const payerEmail = process.env.MERCADO_PAGO_TEST_PAYER_EMAIL;
const runIfConfigured = token && payerEmail && process.env.RUN_MERCADO_PAGO_LIVE_TESTS === "true" ? it : it.skip;

describe("Mercado Pago sandbox payer configuration", () => {
  runIfConfigured("accepts the configured test payer identity with the test credential", async () => {
    expect(payerEmail).toMatch(/^test_user_\d+@testuser\.com$/);

    const response = await fetch("https://api.mercadopago.com/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    });

    expect(response.status).toBe(200);
    const payload = await response.json() as { id?: unknown };
    expect(typeof payload.id).toBe("number");
  }, 20_000);
});
