import { describe, expect, it } from "vitest";
import { calculateRoi } from "./roi";

describe("calculateRoi", () => {
  it("calculates avoided loss, net monthly impact, annual impact and ROI", () => {
    const result = calculateRoi({
      monthlyRevenue: 50_000,
      monthlyFraudLoss: 2_500,
      estimatedReductionPercent: 20,
      monthlySubscription: 149.99,
    });

    expect(result.avoidedLoss).toBe(500);
    expect(result.netMonthlyImpact).toBeCloseTo(350.01, 2);
    expect(result.annualNetImpact).toBeCloseTo(4200.12, 2);
    expect(result.roiPercent).toBeCloseTo(233.36, 2);
  });

  it("caps loss at revenue and reduction at one hundred percent", () => {
    const result = calculateRoi({
      monthlyRevenue: 1_000,
      monthlyFraudLoss: 2_000,
      estimatedReductionPercent: 140,
      monthlySubscription: 100,
    });

    expect(result.avoidedLoss).toBe(1_000);
    expect(result.netMonthlyImpact).toBe(900);
  });

  it("returns a zero ROI percentage when the subscription cost is zero", () => {
    const result = calculateRoi({
      monthlyRevenue: 10_000,
      monthlyFraudLoss: 1_000,
      estimatedReductionPercent: 10,
      monthlySubscription: 0,
    });

    expect(result.roiPercent).toBe(0);
    expect(result.netMonthlyImpact).toBe(100);
  });
});
