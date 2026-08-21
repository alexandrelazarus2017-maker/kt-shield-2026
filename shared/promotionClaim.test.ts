import { describe, expect, it } from "vitest";
import { isLaunchPromotionClaimEligible } from "./promotionClaim";

describe("isLaunchPromotionClaimEligible", () => {
  it("aceita somente as 100 primeiras reservas confirmadas", () => {
    expect(isLaunchPromotionClaimEligible(1)).toBe(true);
    expect(isLaunchPromotionClaimEligible(100)).toBe(true);
    expect(isLaunchPromotionClaimEligible(101)).toBe(false);
  });

  it("rejeita sequências inválidas", () => {
    expect(isLaunchPromotionClaimEligible(0)).toBe(false);
    expect(isLaunchPromotionClaimEligible(-1)).toBe(false);
    expect(isLaunchPromotionClaimEligible(1.5)).toBe(false);
  });
});
