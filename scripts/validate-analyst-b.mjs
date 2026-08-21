import { analyzeWithLlm } from "../server/aiPilot.ts";

const result = await analyzeWithLlm({
  eventId: "synthetic-validation-2026-08-19",
  merchantKey: "synthetic-merchant",
  amountBand: "none",
  currency: "BRL",
  paymentMethod: "pix",
  providerState: "approved",
  velocityBand: "low",
  technicalSignals: ["synthetic:validation"],
  deliveryMismatch: false,
});

const valid = ["low", "medium", "high", "unknown"].includes(result.riskBand)
  && ["low_review", "manual_review", "high_review", "insufficient_data"].includes(result.reviewRecommendation)
  && Array.isArray(result.signals)
  && Array.isArray(result.counterSignals)
  && Array.isArray(result.uncertainties)
  && typeof result.humanReviewRequired === "boolean";

if (!valid) throw new Error("Analyst B returned an invalid structured verdict");

console.log(JSON.stringify({
  ok: true,
  analyst: result.analyst,
  modelId: result.modelId,
  riskBand: result.riskBand,
  reviewRecommendation: result.reviewRecommendation,
  humanReviewRequired: result.humanReviewRequired,
}));
