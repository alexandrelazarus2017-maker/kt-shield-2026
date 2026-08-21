export type PilotRiskBand = "low" | "medium" | "high" | "unknown";
export type PilotReviewRecommendation = "low_review" | "manual_review" | "high_review" | "insufficient_data";

export type MinimizedThreatEvent = {
  eventId: string;
  merchantKey: string;
  amountBand: "none" | "low" | "medium" | "high";
  currency: string;
  paymentMethod: "pix" | "boleto" | "card" | "wallet" | "unknown";
  providerState: "approved" | "pending" | "rejected" | "refunded" | "chargeback" | "unknown";
  velocityBand: "none" | "low" | "medium" | "high";
  technicalSignals: string[];
  deliveryMismatch: boolean;
};

export type AnalystVerdict = {
  analyst: "deterministic" | "llm";
  riskBand: PilotRiskBand;
  reviewRecommendation: PilotReviewRecommendation;
  signals: string[];
  counterSignals: string[];
  uncertainties: string[];
  analystVersion: string;
  modelId: string;
  humanReviewRequired: boolean;
};

export type AnalystComparison = {
  riskBand: PilotRiskBand;
  reviewRecommendation: PilotReviewRecommendation;
  divergent: boolean;
  reasons: string[];
};

export type ThreatArtifact = {
  source: string;
  sourceUrl: string;
  title: string;
  summary: string;
  publishedAt: string | null;
  category: "phishing" | "pix" | "boleto" | "card" | "account" | "malware" | "social_engineering" | "chargeback" | "other";
  fingerprint: string;
};

const safeSignalPattern = /^[a-z0-9:_-]{1,80}$/i;

export function minimizeThreatEvent(input: MinimizedThreatEvent): MinimizedThreatEvent {
  return {
    ...input,
    eventId: input.eventId.trim().slice(0, 128),
    merchantKey: input.merchantKey.trim().slice(0, 128),
    currency: input.currency.trim().toUpperCase().slice(0, 8),
    technicalSignals: Array.from(new Set(input.technicalSignals.filter(signal => safeSignalPattern.test(signal)).map(signal => signal.toLowerCase()))).slice(0, 24),
  };
}

export function analyzeDeterministically(input: MinimizedThreatEvent): AnalystVerdict {
  const event = minimizeThreatEvent(input);
  const signals: string[] = [];
  const counterSignals: string[] = [];
  const uncertainties: string[] = [];
  let points = 0;

  if (event.providerState === "chargeback") { signals.push("provider:chargeback"); points += 4; }
  if (event.providerState === "refunded") { signals.push("provider:refunded"); points += 2; }
  if (event.velocityBand === "high") { signals.push("velocity:high"); points += 3; }
  if (event.deliveryMismatch) { signals.push("delivery:mismatch"); points += 3; }
  if (event.amountBand === "high") { signals.push("amount:high"); points += 1; }
  if (event.paymentMethod === "unknown") { uncertainties.push("payment_method_unknown"); points += 1; }
  if (event.technicalSignals.length === 0) uncertainties.push("technical_signals_missing");
  if (event.providerState === "approved") counterSignals.push("provider:approved");
  if (event.velocityBand === "none" || event.velocityBand === "low") counterSignals.push("velocity:limited");

  const riskBand: PilotRiskBand = points >= 7 ? "high" : points >= 3 ? "medium" : points > 0 ? "low" : "unknown";
  const reviewRecommendation: PilotReviewRecommendation = riskBand === "high" ? "high_review" : riskBand === "medium" ? "manual_review" : riskBand === "low" ? "low_review" : "insufficient_data";

  return {
    analyst: "deterministic",
    riskBand,
    reviewRecommendation,
    signals,
    counterSignals,
    uncertainties,
    analystVersion: "deterministic-2026.08.1",
    modelId: "rules-engine",
    humanReviewRequired: riskBand === "high" || riskBand === "medium" || riskBand === "unknown",
  };
}

export function compareAnalysts(a: AnalystVerdict, b: AnalystVerdict): AnalystComparison {
  const reasons: string[] = [];
  if (a.riskBand !== b.riskBand) reasons.push("risk_band_divergence");
  if (a.reviewRecommendation !== b.reviewRecommendation) reasons.push("review_recommendation_divergence");
  const divergent = reasons.length > 0;
  return {
    riskBand: divergent ? "unknown" : a.riskBand,
    reviewRecommendation: divergent ? "manual_review" : a.reviewRecommendation,
    divergent,
    reasons,
  };
}

export function classifyThreatCategory(text: string): ThreatArtifact["category"] {
  const value = text.toLowerCase();
  if (/phish|p[aá]gina falsa|link falso/.test(value)) return "phishing";
  if (/pix/.test(value)) return "pix";
  if (/boleto/.test(value)) return "boleto";
  if (/cart[aã]o|card/.test(value)) return "card";
  if (/conta|account|credencial/.test(value)) return "account";
  if (/malware|ransomware|trojan/.test(value)) return "malware";
  if (/engenharia social|social engineering|whatsapp/.test(value)) return "social_engineering";
  if (/chargeback|contesta[cç][aã]o/.test(value)) return "chargeback";
  return "other";
}

export function normalizeThreatArtifact(input: Omit<ThreatArtifact, "category" | "fingerprint">): ThreatArtifact {
  const title = input.title.trim().slice(0, 255);
  const summary = input.summary.trim().slice(0, 2000);
  const sourceUrl = input.sourceUrl.trim();
  const fingerprint = `${input.source}|${sourceUrl}|${title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 191);
  return { ...input, title, summary, sourceUrl, category: classifyThreatCategory(`${title} ${summary}`), fingerprint };
}
