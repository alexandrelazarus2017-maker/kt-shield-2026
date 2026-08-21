import { afterAll, describe, expect, it } from "vitest";
import {
  cancelMercadoPagoPreapproval,
  createPendingMercadoPagoPreapproval,
} from "./mercadoPagoSubscription";
import { shouldRunReversiblePreapprovalTest } from "./mercado-pago-live-test-gate";

const accessToken = process.env.MERCADO_PAGO_TEST_ACCESS_TOKEN;
const payerEmail = process.env.MERCADO_PAGO_TEST_PAYER_EMAIL;
const siteOrigin = process.env.VITE_PUBLIC_SITE_ORIGIN ?? "https://app.example.test";
const runIfConfigured = shouldRunReversiblePreapprovalTest({
  accessToken,
  payerEmail,
  explicitOptIn: process.env.RUN_MERCADO_PAGO_PREAPPROVAL_REVERSIBLE_TEST,
}) ? it : it.skip;
let createdPreapprovalId: string | undefined;

describe("Mercado Pago reversible promotional preapproval", () => {
  runIfConfigured("creates one pending test preapproval without charging a customer", async () => {
    const created = await createPendingMercadoPagoPreapproval({
      accessToken: accessToken!,
      plan: "Standard",
      externalReference: `ktshield_test_${crypto.randomUUID()}`,
      firstCyclePriceCents: 5000,
      backUrl: new URL("/assinatura", siteOrigin).toString(),
      payerEmail: payerEmail!,
    });

    createdPreapprovalId = created.id;
    expect(created.id).toBeTruthy();
    expect(created.init_point).toMatch(/^https:\/\//);
    expect(created.status).toBe("pending");
  }, 30_000);

  afterAll(async () => {
    if (!accessToken || !payerEmail || !createdPreapprovalId) return;
    const cancelled = await cancelMercadoPagoPreapproval({
      accessToken,
      preapprovalId: createdPreapprovalId,
    });
    expect(cancelled.id).toBe(createdPreapprovalId);
    expect(cancelled.status).toBe("cancelled");
  }, 30_000);
});
