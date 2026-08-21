import { describe, expect, it } from "vitest";
import { canActivateProduction, getLaunchBlockers, getLaunchConfig } from "./launchConfig";

describe("central launch configuration", () => {
  it("keeps production blocked when external inputs are absent", () => {
    const config = getLaunchConfig({});
    expect(canActivateProduction(config)).toBe(false);
    expect(getLaunchBlockers(config)).toEqual(expect.arrayContaining([
      "KT_SHIELD_PROCESSING_ENABLED",
      "KT_SHIELD_LEGAL_REVIEW_APPROVED",
      "KT_SHIELD_PROMOTION_FLOW_VALIDATED",
      "KT_SHIELD_PUBLIC_INTELLIGENCE_CRON_BOUND",
      "KT_SHIELD_ANALYSIS_AB_VALIDATED",
      "KT_SHIELD_EDITORIAL_EXECUTION_VALIDATED",
      "KT_SHIELD_STRESS_TEST_EVIDENCE_LOOP_VALIDATED",
      "MERCADO_LIVRE_CREDENTIALS_OR_REDIRECT",
      "MERCADO_PAGO_CREDENTIALS_AND_PLAN_URLS",
    ]));
  });

  it("keeps the three plan prices distinct from checkout URLs", () => {
    const config = getLaunchConfig({
      MERCADO_PAGO_STANDARD_URL: "https://mp.example/standard",
      MERCADO_PAGO_PROFESSIONAL_URL: "https://mp.example/professional",
      MERCADO_PAGO_ADVANTAGE_URL: "https://mp.example/advantage",
    });
    expect(config.plans.Standard).toMatchObject({ firstMonthPriceCents: 10000, recurringPriceCents: 14999, checkoutUrl: "https://mp.example/standard" });
    expect(config.plans.Professional).toMatchObject({ firstMonthPriceCents: 15000, recurringPriceCents: 19999, checkoutUrl: "https://mp.example/professional" });
    expect(config.plans.Advanced).toMatchObject({ publicName: "Advantage", firstMonthPriceCents: 20000, recurringPriceCents: 24999, checkoutUrl: "https://mp.example/advantage" });
  });

  it("requires every external gate before activation", () => {
    const config = getLaunchConfig({
      KT_SHIELD_PROCESSING_ENABLED: "true",
      KT_SHIELD_LEGAL_REVIEW_APPROVED: "true",
      KT_SHIELD_PROMOTION_STRATEGY: "api_preapproval_after_eligibility",
      KT_SHIELD_PROMOTION_FLOW_VALIDATED: "true",
      MERCADO_LIVRE_CLIENT_ID: "id",
      MERCADO_LIVRE_CLIENT_SECRET: "secret",
      MERCADO_LIVRE_REDIRECT_URI: "https://example.com/callback",
      MERCADO_LIVRE_PROCESSING_ENABLED: "true",
      MERCADO_LIVRE_CONTROL_PLANE_APPROVED: "true",
      META_WEBHOOK_VERIFY_TOKEN: "verify",
      META_APP_SECRET: "secret",
      META_PROCESSING_ENABLED: "true",
      META_CONTROL_PLANE_APPROVED: "true",
      MERCADO_PAGO_ACCESS_TOKEN: "token",
      MERCADO_PAGO_PUBLIC_KEY: "public",
      MERCADO_PAGO_WEBHOOK_SECRET: "secret",
      MERCADO_PAGO_PROCESSING_ENABLED: "true",
      MERCADO_PAGO_STANDARD_URL: "https://mp.example/standard",
      MERCADO_PAGO_PROFESSIONAL_URL: "https://mp.example/professional",
      MERCADO_PAGO_ADVANTAGE_URL: "https://mp.example/advantage",
      KT_SHIELD_PUBLIC_INTELLIGENCE_CRON_BOUND: "true",
      KT_SHIELD_ANALYSIS_AB_VALIDATED: "true",
      KT_SHIELD_EDITORIAL_EXECUTION_VALIDATED: "true",
      KT_SHIELD_STRESS_TEST_EVIDENCE_LOOP_VALIDATED: "true",
    });
    expect(canActivateProduction(config)).toBe(true);
    expect(getLaunchBlockers(config)).toEqual([]);
  });

  it("keeps commercial activation blocked when the external gates pass but the intelligence core is incomplete", () => {
    const config = getLaunchConfig({
      KT_SHIELD_PROCESSING_ENABLED: "true",
      KT_SHIELD_LEGAL_REVIEW_APPROVED: "true",
      KT_SHIELD_PROMOTION_STRATEGY: "api_preapproval_after_eligibility",
      KT_SHIELD_PROMOTION_FLOW_VALIDATED: "true",
      MERCADO_LIVRE_CLIENT_ID: "id",
      MERCADO_LIVRE_CLIENT_SECRET: "secret",
      MERCADO_LIVRE_REDIRECT_URI: "https://example.com/callback",
      MERCADO_LIVRE_PROCESSING_ENABLED: "true",
      MERCADO_LIVRE_CONTROL_PLANE_APPROVED: "true",
      META_WEBHOOK_VERIFY_TOKEN: "verify",
      META_APP_SECRET: "secret",
      META_PROCESSING_ENABLED: "true",
      META_CONTROL_PLANE_APPROVED: "true",
      MERCADO_PAGO_ACCESS_TOKEN: "token",
      MERCADO_PAGO_PUBLIC_KEY: "public",
      MERCADO_PAGO_WEBHOOK_SECRET: "secret",
      MERCADO_PAGO_PROCESSING_ENABLED: "true",
      MERCADO_PAGO_STANDARD_URL: "https://mp.example/standard",
      MERCADO_PAGO_PROFESSIONAL_URL: "https://mp.example/professional",
      MERCADO_PAGO_ADVANTAGE_URL: "https://mp.example/advantage",
      KT_SHIELD_PUBLIC_INTELLIGENCE_CRON_BOUND: "true",
      KT_SHIELD_ANALYSIS_AB_VALIDATED: "true",
      KT_SHIELD_EDITORIAL_EXECUTION_VALIDATED: "true",
    });
    expect(canActivateProduction(config)).toBe(false);
    expect(getLaunchBlockers(config)).toContain("KT_SHIELD_STRESS_TEST_EVIDENCE_LOOP_VALIDATED");
  });
});
