import { describe, expect, it } from "vitest";
import { clampLaunchEnrollmentCount, isLaunchCampaignActive, isLaunchCampaignSoldOut, LAUNCH_CAMPAIGN_LIMIT } from "./campaign";

describe("launch campaign rules", () => {
  it("keeps the campaign active without an end date when enabled", () => {
    expect(isLaunchCampaignActive({ enabled: true, endAt: "", nowMs: Date.UTC(2026, 7, 14) })).toBe(true);
  });

  it("disables the campaign when the configured end date has passed", () => {
    expect(isLaunchCampaignActive({ enabled: true, endAt: "2026-08-13T23:59:59Z", nowMs: Date.UTC(2026, 7, 14) })).toBe(false);
  });

  it("fails closed for an invalid configured end date", () => {
    expect(isLaunchCampaignActive({ enabled: true, endAt: "not-a-date", nowMs: Date.UTC(2026, 7, 14) })).toBe(false);
  });

  it("clamps missing, negative and oversized enrollment counts", () => {
    expect(clampLaunchEnrollmentCount(undefined)).toBe(0);
    expect(clampLaunchEnrollmentCount(-4)).toBe(0);
    expect(clampLaunchEnrollmentCount(LAUNCH_CAMPAIGN_LIMIT + 25)).toBe(LAUNCH_CAMPAIGN_LIMIT);
  });

  it("reports the campaign as sold out only at the limit", () => {
    expect(isLaunchCampaignSoldOut(LAUNCH_CAMPAIGN_LIMIT - 1)).toBe(false);
    expect(isLaunchCampaignSoldOut(LAUNCH_CAMPAIGN_LIMIT)).toBe(true);
    expect(isLaunchCampaignSoldOut(LAUNCH_CAMPAIGN_LIMIT + 1)).toBe(true);
  });
});
