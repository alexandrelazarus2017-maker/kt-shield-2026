import { describe, expect, it } from "vitest";

const runLiveCheck = process.env.RUN_MERCADO_PAGO_PLAN_URL_CHECK === "true";
const planUrls = [
  { name: "Standard", url: process.env.MERCADO_PAGO_STANDARD_URL, amount: 149.9 },
  { name: "Professional", url: process.env.MERCADO_PAGO_PROFESSIONAL_URL, amount: 199.9 },
  { name: "Advantage", url: process.env.MERCADO_PAGO_ADVANTAGE_URL, amount: 249.99 },
];
const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;

/**
 * Reads the official plan resource only. It never submits a checkout form,
 * creates a payer, or activates a subscription.
 */
describe.skipIf(!runLiveCheck)("Mercado Pago official recurring plan URLs (live opt-in)", () => {
  it("maps every checkout URL to an active plan with the approved recurring amount", async () => {
    expect(accessToken).toBeTruthy();
    expect(planUrls.every(({ url }) => Boolean(url))).toBe(true);

    const responses = await Promise.all(planUrls.map(async (plan) => {
      const url = new URL(plan.url!);
      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe("www.mercadopago.com.br");
      expect(url.pathname).toContain("/subscriptions/checkout");
      const planId = url.searchParams.get("preapproval_plan_id");
      expect(planId).toBeTruthy();
      const response = await fetch(`https://api.mercadopago.com/preapproval_plan/${planId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      return { plan, response };
    }));

    for (const { plan, response } of responses) {
      expect(response.status).toBeGreaterThanOrEqual(200);
      expect(response.status).toBeLessThan(400);
      const body = await response.json();
      expect(body.status).toBe("active");
      expect(body.auto_recurring.frequency).toBe(1);
      expect(body.auto_recurring.frequency_type).toBe("months");
      expect(body.auto_recurring.transaction_amount).toBe(plan.amount);
    }
  }, 30_000);
});
