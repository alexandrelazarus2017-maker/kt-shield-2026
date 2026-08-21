import {
  CURRENT_CONTRACT_VERSION,
  getFirstCyclePriceForEnrollment,
  getRecurringPriceCents,
  type BillingPlan,
} from "./billing";

export const SUBSCRIPTION_INTENT_TTL_MS = 20 * 60 * 1000;

export type SubscriptionIntentDraft = {
  tenantKey: string;
  externalReference: string;
  plan: BillingPlan;
  firstMonthPriceCents: number;
  recurringPriceCents: number;
  contractVersion: typeof CURRENT_CONTRACT_VERSION;
  contractAcceptedAt: Date;
  expiresAt: Date;
};

export function buildSubscriptionIntentDraft(input: {
  tenantKey: string;
  externalReference: string;
  plan: BillingPlan;
  confirmedApprovedEnrollments: number;
  now: Date;
}): SubscriptionIntentDraft {
  if (!input.tenantKey.trim()) throw new Error("tenantKey is required");
  if (!/^ktshield_[a-z0-9-]{16,}$/i.test(input.externalReference)) {
    throw new Error("externalReference is invalid");
  }
  if (!(input.now instanceof Date) || Number.isNaN(input.now.getTime())) {
    throw new Error("now is required");
  }

  return {
    tenantKey: input.tenantKey,
    externalReference: input.externalReference,
    plan: input.plan,
    firstMonthPriceCents: getFirstCyclePriceForEnrollment(input.plan, input.confirmedApprovedEnrollments),
    recurringPriceCents: getRecurringPriceCents(input.plan),
    contractVersion: CURRENT_CONTRACT_VERSION,
    contractAcceptedAt: input.now,
    expiresAt: new Date(input.now.getTime() + SUBSCRIPTION_INTENT_TTL_MS),
  };
}
