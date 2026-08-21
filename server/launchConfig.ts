import { PLAN_PRICING, type BillingPlan } from "@shared/billing";

export type LaunchPlanConfig = {
  plan: BillingPlan;
  publicName: string;
  firstMonthPriceCents: number;
  recurringPriceCents: number;
  checkoutUrl: string;
};

export type LaunchConfig = {
  processingEnabled: boolean;
  legalReviewApproved: boolean;
  promotion: {
    strategy: string;
    validated: boolean;
  };
  mercadoLivre: {
    enabled: boolean;
    configured: boolean;
    redirectUri: string;
  };
  meta: {
    enabled: boolean;
    configured: boolean;
  };
  mercadoPago: {
    enabled: boolean;
    configured: boolean;
  };
  intelligence: {
    collectorCronBound: boolean;
    analysisABValidated: boolean;
    editorialExecutionIsolated: boolean;
    stressTestEvidenceLoopValidated: boolean;
  };
  plans: Record<BillingPlan, LaunchPlanConfig>;
};

function readBoolean(value: string | undefined) {
  return value === "true";
}

function readUrl(value: string | undefined) {
  return value?.trim() ?? "";
}

export function getLaunchConfig(env: NodeJS.ProcessEnv = process.env): LaunchConfig {
  const plans = {
    Standard: {
      plan: "Standard" as const,
      publicName: PLAN_PRICING.Standard.displayName,
      firstMonthPriceCents: PLAN_PRICING.Standard.firstMonthPriceCents,
      recurringPriceCents: PLAN_PRICING.Standard.recurringPriceCents,
      checkoutUrl: readUrl(env.MERCADO_PAGO_STANDARD_URL),
    },
    Professional: {
      plan: "Professional" as const,
      publicName: PLAN_PRICING.Professional.displayName,
      firstMonthPriceCents: PLAN_PRICING.Professional.firstMonthPriceCents,
      recurringPriceCents: PLAN_PRICING.Professional.recurringPriceCents,
      checkoutUrl: readUrl(env.MERCADO_PAGO_PROFESSIONAL_URL),
    },
    Advanced: {
      plan: "Advanced" as const,
      publicName: PLAN_PRICING.Advanced.displayName,
      firstMonthPriceCents: PLAN_PRICING.Advanced.firstMonthPriceCents,
      recurringPriceCents: PLAN_PRICING.Advanced.recurringPriceCents,
      checkoutUrl: readUrl(env.MERCADO_PAGO_ADVANTAGE_URL),
    },
  };

  const mercadoLivreConfigured = Boolean(env.MERCADO_LIVRE_CLIENT_ID && env.MERCADO_LIVRE_CLIENT_SECRET && env.MERCADO_LIVRE_REDIRECT_URI);
  const metaConfigured = Boolean(env.META_WEBHOOK_VERIFY_TOKEN && env.META_APP_SECRET);
  const mercadoPagoConfigured = Boolean(env.MERCADO_PAGO_ACCESS_TOKEN && env.MERCADO_PAGO_PUBLIC_KEY && env.MERCADO_PAGO_WEBHOOK_SECRET && plans.Standard.checkoutUrl && plans.Professional.checkoutUrl && plans.Advanced.checkoutUrl);
  const processingEnabled = readBoolean(env.KT_SHIELD_PROCESSING_ENABLED);
  const legalReviewApproved = readBoolean(env.KT_SHIELD_LEGAL_REVIEW_APPROVED);
  const promotionStrategy = readUrl(env.KT_SHIELD_PROMOTION_STRATEGY);
  const promotionValidated = promotionStrategy === "api_preapproval_after_eligibility" && readBoolean(env.KT_SHIELD_PROMOTION_FLOW_VALIDATED);
  const intelligence = {
    collectorCronBound: readBoolean(env.KT_SHIELD_PUBLIC_INTELLIGENCE_CRON_BOUND),
    analysisABValidated: readBoolean(env.KT_SHIELD_ANALYSIS_AB_VALIDATED),
    editorialExecutionIsolated: readBoolean(env.KT_SHIELD_EDITORIAL_EXECUTION_VALIDATED),
    stressTestEvidenceLoopValidated: readBoolean(env.KT_SHIELD_STRESS_TEST_EVIDENCE_LOOP_VALIDATED),
  };

  return {
    processingEnabled,
    legalReviewApproved,
    promotion: { strategy: promotionStrategy, validated: promotionValidated },
    mercadoLivre: { enabled: readBoolean(env.MERCADO_LIVRE_PROCESSING_ENABLED) && readBoolean(env.MERCADO_LIVRE_CONTROL_PLANE_APPROVED), configured: mercadoLivreConfigured, redirectUri: readUrl(env.MERCADO_LIVRE_REDIRECT_URI) },
    meta: { enabled: readBoolean(env.META_PROCESSING_ENABLED) && readBoolean(env.META_CONTROL_PLANE_APPROVED), configured: metaConfigured },
    mercadoPago: { enabled: readBoolean(env.MERCADO_PAGO_PROCESSING_ENABLED), configured: mercadoPagoConfigured },
    intelligence,
    plans,
  };
}

export function canActivateProduction(config: LaunchConfig) {
  return config.processingEnabled && config.legalReviewApproved && config.promotion.validated && config.mercadoLivre.enabled && config.mercadoLivre.configured && config.meta.enabled && config.meta.configured && config.mercadoPago.enabled && config.mercadoPago.configured && config.intelligence.collectorCronBound && config.intelligence.analysisABValidated && config.intelligence.editorialExecutionIsolated && config.intelligence.stressTestEvidenceLoopValidated;
}

export function getLaunchBlockers(config: LaunchConfig) {
  const blockers: string[] = [];
  if (!config.processingEnabled) blockers.push("KT_SHIELD_PROCESSING_ENABLED");
  if (!config.legalReviewApproved) blockers.push("KT_SHIELD_LEGAL_REVIEW_APPROVED");
  if (!config.promotion.validated) blockers.push("KT_SHIELD_PROMOTION_FLOW_VALIDATED");
  if (!config.mercadoLivre.configured) blockers.push("MERCADO_LIVRE_CREDENTIALS_OR_REDIRECT");
  if (!config.mercadoLivre.enabled) blockers.push("MERCADO_LIVRE_CONTROL_PLANE_APPROVED");
  if (!config.meta.configured) blockers.push("META_CREDENTIALS");
  if (!config.meta.enabled) blockers.push("META_CONTROL_PLANE_APPROVED");
  if (!config.mercadoPago.configured) blockers.push("MERCADO_PAGO_CREDENTIALS_AND_PLAN_URLS");
  if (!config.mercadoPago.enabled) blockers.push("MERCADO_PAGO_PROCESSING_ENABLED");
  if (!config.intelligence.collectorCronBound) blockers.push("KT_SHIELD_PUBLIC_INTELLIGENCE_CRON_BOUND");
  if (!config.intelligence.analysisABValidated) blockers.push("KT_SHIELD_ANALYSIS_AB_VALIDATED");
  if (!config.intelligence.editorialExecutionIsolated) blockers.push("KT_SHIELD_EDITORIAL_EXECUTION_VALIDATED");
  if (!config.intelligence.stressTestEvidenceLoopValidated) blockers.push("KT_SHIELD_STRESS_TEST_EVIDENCE_LOOP_VALIDATED");
  return blockers;
}
