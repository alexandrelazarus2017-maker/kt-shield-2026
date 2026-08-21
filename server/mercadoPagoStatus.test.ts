import { describe, expect, it } from "vitest";
import { getMercadoPagoStatus } from "./mercadoPagoStatus";

describe("Mercado Pago readiness status", () => {
  it("reports configured credentials but blocked read-only production", () => {
    expect(getMercadoPagoStatus({
      accessToken: "token",
      publicKey: "public",
      webhookSecret: "webhook",
      processingEnabled: false,
    })).toEqual({
      credentialsConfigured: true,
      webhookConfigured: true,
      checkoutConfigured: false,
      processingEnabled: false,
      readOnly: true,
      productionReady: false,
      activationBlocked: true,
    });
  });

  it("requires checkout and explicit processing enablement for productionReady", () => {
    expect(getMercadoPagoStatus({
      accessToken: "token",
      publicKey: "public",
      webhookSecret: "webhook",
      directSignupUrl: "https://checkout.example/plan",
      processingEnabled: false,
    }).productionReady).toBe(false);

    expect(getMercadoPagoStatus({
      accessToken: "token",
      publicKey: "public",
      webhookSecret: "webhook",
      directSignupUrl: "https://checkout.example/plan",
      processingEnabled: true,
    }).productionReady).toBe(true);
  });
});
