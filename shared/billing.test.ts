import { describe, expect, it } from "vitest";
import { CURRENT_CONTRACT_VERSION, getFirstCyclePriceCents, getFirstCyclePriceForEnrollment, getLaunchClaimKey, getPlanPricing, getRecurringPriceCents, isBillingPlan, isLaunchEligible, LAUNCH_FIRST_MONTH_PRICE_CENTS, LAUNCH_LIMIT, MINIMUM_CONTRACT_MONTHS, PLAN_PRICING, POST_LAUNCH_FIRST_MONTH_DISCOUNT_CENTS } from "./billing";

describe("launch billing pricing", () => {
  it("keeps the R$ 50 launch price only for the first 100 eligible enrollments", () => {
    expect(LAUNCH_LIMIT).toBe(100);
    expect(LAUNCH_FIRST_MONTH_PRICE_CENTS).toBe(5000);
    expect(getFirstCyclePriceCents("Standard", true)).toBe(5000);
    expect(getFirstCyclePriceCents("Professional", true)).toBe(5000);
    expect(getFirstCyclePriceCents("Advanced", true)).toBe(5000);
  });

  it("applies the one-time R$ 49,99 discount to the first cycle after the campaign limit", () => {
    expect(POST_LAUNCH_FIRST_MONTH_DISCOUNT_CENTS).toBe(4999);
    expect(PLAN_PRICING.Standard).toEqual({ displayName: "Standard", firstMonthPriceCents: 10000, recurringPriceCents: 14999 });
    expect(PLAN_PRICING.Professional).toEqual({ displayName: "Professional", firstMonthPriceCents: 15000, recurringPriceCents: 19999 });
    expect(PLAN_PRICING.Advanced).toEqual({ displayName: "Advantage", firstMonthPriceCents: 20000, recurringPriceCents: 24999 });
    expect(PLAN_PRICING.Standard.recurringPriceCents - PLAN_PRICING.Standard.firstMonthPriceCents).toBe(4999);
    expect(PLAN_PRICING.Professional.recurringPriceCents - PLAN_PRICING.Professional.firstMonthPriceCents).toBe(4999);
    expect(PLAN_PRICING.Advanced.recurringPriceCents - PLAN_PRICING.Advanced.firstMonthPriceCents).toBe(4999);
    expect(getFirstCyclePriceCents("Standard", false)).toBe(10000);
    expect(getFirstCyclePriceCents("Advanced", false)).toBe(20000);
  });

  it("uses only confirmed approved enrollment count and prevents duplicate claims", () => {
    expect(isLaunchEligible(0)).toBe(true);
    expect(isLaunchEligible(99)).toBe(true);
    expect(isLaunchEligible(100)).toBe(false);
    expect(isLaunchEligible(-1)).toBe(false);
    expect(isLaunchEligible(1.5)).toBe(false);
    expect(isLaunchEligible(10, true)).toBe(false);
    expect(getFirstCyclePriceForEnrollment("Standard", 99)).toBe(5000);
    expect(getFirstCyclePriceForEnrollment("Standard", 100)).toBe(10000);
    expect(getFirstCyclePriceForEnrollment("Standard", 10, true)).toBe(10000);
  });

  it("always uses normal plan rates after the first cycle", () => {
    expect(getRecurringPriceCents("Standard")).toBe(14999);
    expect(getRecurringPriceCents("Professional")).toBe(19999);
    expect(getRecurringPriceCents("Advanced")).toBe(24999);
  });

  it("creates stable campaign claim keys without reserving slots", () => {
    expect(getLaunchClaimKey(" enrollment-42 ")).toBe("launch-100-2026:enrollment-42");
    expect(getLaunchClaimKey("   ")).toBe(null);
  });

  it("keeps the contract term and internal slug stable", () => {
    expect(MINIMUM_CONTRACT_MONTHS).toBe(12);
    expect(CURRENT_CONTRACT_VERSION).toBe("0.1");
    expect(isBillingPlan("Standard")).toBe(true);
    expect(isBillingPlan("Professional")).toBe(true);
    expect(isBillingPlan("Advanced")).toBe(true);
    expect(isBillingPlan("Advantage")).toBe(false);
    expect(getPlanPricing("Advanced").displayName).toBe("Advantage");
  });
});
