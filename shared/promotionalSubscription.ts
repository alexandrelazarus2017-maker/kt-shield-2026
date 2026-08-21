import type { BillingPlan } from "./billing";

const PLAN_LABELS: Record<BillingPlan, string> = {
  Standard: "KT-Shield 2026 — Standard",
  Professional: "KT-Shield 2026 — Professional",
  Advanced: "KT-Shield 2026 — Advantage",
};

function centsToBrl(cents: number) {
  if (!Number.isInteger(cents) || cents <= 0) throw new Error("amount must be a positive integer in cents");
  return cents / 100;
}

export function buildPendingPromotionalPreapproval(input: {
  plan: BillingPlan;
  externalReference: string;
  firstCyclePriceCents: number;
  backUrl: string;
  payerEmail: string;
}) {
  if (!input.externalReference.startsWith("ktshield_")) throw new Error("external reference is invalid");
  if (!input.backUrl.startsWith("https://")) throw new Error("backUrl must use HTTPS");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.payerEmail)) throw new Error("payer email is invalid");
  return {
    reason: PLAN_LABELS[input.plan],
    external_reference: input.externalReference,
    back_url: input.backUrl,
    payer_email: input.payerEmail,
    auto_recurring: {
      frequency: 1,
      frequency_type: "months" as const,
      transaction_amount: centsToBrl(input.firstCyclePriceCents),
      currency_id: "BRL" as const,
    },
    status: "pending" as const,
  };
}

export function buildRecurringAmountUpdate(recurringPriceCents: number) {
  return {
    auto_recurring: {
      transaction_amount: centsToBrl(recurringPriceCents),
      currency_id: "BRL" as const,
    },
  };
}
