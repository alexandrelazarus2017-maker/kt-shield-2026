export const LAUNCH_CAMPAIGN_KEY = "launch-100-2026" as const;
export const LAUNCH_LIMIT = 100 as const;
export const LAUNCH_FIRST_MONTH_PRICE_CENTS = 5_000 as const;
export const POST_LAUNCH_FIRST_MONTH_DISCOUNT_CENTS = 4_999 as const;
export const MINIMUM_CONTRACT_MONTHS = 12 as const;
export const CURRENT_CONTRACT_VERSION = "0.1" as const;

function applyPostLaunchFirstMonthDiscount(recurringPriceCents: number) {
  return recurringPriceCents - POST_LAUNCH_FIRST_MONTH_DISCOUNT_CENTS;
}

/**
 * Internal plan slugs remain stable for persistence compatibility. The public
 * name of `Advanced` is `Advantage`.
 */
export const PLAN_PRICING = {
  Standard: { displayName: "Standard", firstMonthPriceCents: applyPostLaunchFirstMonthDiscount(14_999), recurringPriceCents: 14_999 },
  Professional: { displayName: "Professional", firstMonthPriceCents: applyPostLaunchFirstMonthDiscount(19_999), recurringPriceCents: 19_999 },
  Advanced: { displayName: "Advantage", firstMonthPriceCents: applyPostLaunchFirstMonthDiscount(24_999), recurringPriceCents: 24_999 },
} as const;

export type BillingPlan = keyof typeof PLAN_PRICING;

export function isBillingPlan(value: string): value is BillingPlan {
  return value in PLAN_PRICING;
}

export function getPlanPricing(plan: BillingPlan) {
  return PLAN_PRICING[plan];
}

export function getFirstCyclePriceCents(plan: BillingPlan, launchEligible: boolean) {
  return launchEligible ? LAUNCH_FIRST_MONTH_PRICE_CENTS : getPlanPricing(plan).firstMonthPriceCents;
}

/**
 * Eligibility is based only on confirmed approved enrollments. A claimed flag
 * prevents retrying the same enrollment from consuming a promotional slot.
 * This pure function does not reserve a slot or mutate persistence.
 */
export function isLaunchEligible(confirmedApprovedEnrollments: number, alreadyClaimed = false) {
  return Number.isInteger(confirmedApprovedEnrollments)
    && confirmedApprovedEnrollments >= 0
    && confirmedApprovedEnrollments < LAUNCH_LIMIT
    && !alreadyClaimed;
}

export function getFirstCyclePriceForEnrollment(
  plan: BillingPlan,
  confirmedApprovedEnrollments: number,
  alreadyClaimed = false,
) {
  return getFirstCyclePriceCents(plan, isLaunchEligible(confirmedApprovedEnrollments, alreadyClaimed));
}

/** The recurring price is never promotional; it is always the plan's normal rate. */
export function getRecurringPriceCents(plan: BillingPlan) {
  return getPlanPricing(plan).recurringPriceCents;
}

/**
 * Stable idempotency key for the future persistence layer. It does not reserve
 * a slot by itself; the database must enforce uniqueness on this key.
 */
export function getLaunchClaimKey(enrollmentId: string) {
  const normalized = enrollmentId.trim();
  return normalized ? `${LAUNCH_CAMPAIGN_KEY}:${normalized}` : null;
}
