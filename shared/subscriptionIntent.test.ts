import { describe, expect, it } from "vitest";
import { buildSubscriptionIntentDraft, SUBSCRIPTION_INTENT_TTL_MS } from "./subscriptionIntent";

describe("buildSubscriptionIntentDraft", () => {
  const now = new Date("2026-08-15T12:00:00.000Z");
  const externalReference = "ktshield_9d6f77c7-80b8-4dc8-9a7a-5d0011a91a71";

  it("preserva a promoção de R$ 50,00 somente enquanto houver menos de 100 adesões aprovadas", () => {
    const draft = buildSubscriptionIntentDraft({ tenantKey: "tenant-a", externalReference, plan: "Professional", confirmedApprovedEnrollments: 99, now });

    expect(draft.firstMonthPriceCents).toBe(5_000);
    expect(draft.recurringPriceCents).toBe(19_999);
    expect(draft.contractAcceptedAt).toEqual(now);
    expect(draft.expiresAt.getTime()).toBe(now.getTime() + SUBSCRIPTION_INTENT_TTL_MS);
  });

  it("usa o desconto único de R$ 49,99 após as 100 adesões aprovadas", () => {
    const draft = buildSubscriptionIntentDraft({ tenantKey: "tenant-a", externalReference, plan: "Advanced", confirmedApprovedEnrollments: 100, now });

    expect(draft.firstMonthPriceCents).toBe(20_000);
    expect(draft.recurringPriceCents).toBe(24_999);
  });

  it("recusa referências externas que não seguem o formato opaco da plataforma", () => {
    expect(() => buildSubscriptionIntentDraft({ tenantKey: "tenant-a", externalReference: "customer@email.com", plan: "Standard", confirmedApprovedEnrollments: 0, now })).toThrow("externalReference is invalid");
  });
});
