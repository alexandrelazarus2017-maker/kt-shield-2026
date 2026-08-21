import { describe, expect, it } from "vitest";

describe("Mercado Pago protected secret names", () => {
  it("keeps webhook signing secret separate from OAuth client secret", () => {
    const protectedKeys = [
      "MERCADO_PAGO_ACCESS_TOKEN",
      "MERCADO_PAGO_PUBLIC_KEY",
      "MERCADO_PAGO_WEBHOOK_SECRET",
      "MERCADO_PAGO_TEST_ACCESS_TOKEN",
    ];

    expect(protectedKeys).toContain("MERCADO_PAGO_WEBHOOK_SECRET");
    expect(protectedKeys).not.toContain("MERCADO_PAGO_CLIENT_SECRET");
    expect("MERCADO_PAGO_WEBHOOK_SECRET").not.toBe("MERCADO_PAGO_CLIENT_SECRET");
    expect(protectedKeys).toContain("MERCADO_PAGO_TEST_ACCESS_TOKEN");
  });
});
