export type RoiInputs = {
  monthlyRevenue: number;
  monthlyFraudLoss: number;
  estimatedReductionPercent: number;
  monthlySubscription: number;
};

export type RoiResult = {
  avoidedLoss: number;
  netMonthlyImpact: number;
  annualNetImpact: number;
  roiPercent: number;
};

export function calculateRoi(inputs: RoiInputs): RoiResult {
  const monthlyRevenue = Math.max(0, Number.isFinite(inputs.monthlyRevenue) ? inputs.monthlyRevenue : 0);
  const monthlyFraudLoss = Math.min(
    monthlyRevenue || Number.POSITIVE_INFINITY,
    Math.max(0, Number.isFinite(inputs.monthlyFraudLoss) ? inputs.monthlyFraudLoss : 0),
  );
  const estimatedReductionPercent = Math.min(
    100,
    Math.max(0, Number.isFinite(inputs.estimatedReductionPercent) ? inputs.estimatedReductionPercent : 0),
  );
  const monthlySubscription = Math.max(0, Number.isFinite(inputs.monthlySubscription) ? inputs.monthlySubscription : 0);
  const avoidedLoss = monthlyFraudLoss * (estimatedReductionPercent / 100);
  const netMonthlyImpact = avoidedLoss - monthlySubscription;
  const annualNetImpact = netMonthlyImpact * 12;
  const roiPercent = monthlySubscription > 0 ? (netMonthlyImpact / monthlySubscription) * 100 : 0;

  return { avoidedLoss, netMonthlyImpact, annualNetImpact, roiPercent };
}
