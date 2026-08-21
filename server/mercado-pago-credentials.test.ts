import { describe, expect, it } from "vitest";

describe("Mercado Pago production credentials", () => {
  it("requires the protected Access Token configuration", () => {
    expect(process.env.MERCADO_PAGO_ACCESS_TOKEN, "MERCADO_PAGO_ACCESS_TOKEN must be configured").toBeTruthy();
  });

  it("requires the protected credentials and official URLs used by the commercial flow", () => {
    const protectedKeys = [
      "MERCADO_PAGO_ACCESS_TOKEN",
      "MERCADO_PAGO_PUBLIC_KEY",
      "MERCADO_PAGO_WEBHOOK_SECRET",
    ] as const;
    const planUrlKeys = [
      "MERCADO_PAGO_STANDARD_URL",
      "MERCADO_PAGO_PROFESSIONAL_URL",
      "MERCADO_PAGO_ADVANTAGE_URL",
    ] as const;

    for (const key of protectedKeys) {
      expect(process.env[key], `${key} must be configured`).toBeTruthy();
    }
    for (const key of planUrlKeys) {
      expect(process.env[key], `${key} must be configured`).toMatch(/^https:\/\//);
    }
  });

  it.skipIf(process.env.RUN_LIVE_MP_TESTS !== "1")(
    "authenticates a read-only payment methods request when live checks are enabled",
    async () => {
      const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
      expect(token, "MERCADO_PAGO_ACCESS_TOKEN must be configured").toBeTruthy();

      const response = await fetch("https://api.mercadopago.com/v1/payment_methods", {
        headers: { Authorization: `Bearer ${token}` },
      });

      expect(response.status).toBe(200);
      const body = await response.json();
      expect(Array.isArray(body)).toBe(true);
    },
    15_000,
  );
});
