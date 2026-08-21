export const LAUNCH_CAMPAIGN_LIMIT = 100;
export const LAUNCH_CAMPAIGN_FIRST_MONTH_PRICE = "R$ 50,00";

export function isLaunchCampaignActive({
  nowMs = Date.now(),
  enabled = true,
  endAt = "",
}: {
  nowMs?: number;
  enabled?: boolean;
  endAt?: string;
} = {}) {
  if (!enabled) return false;
  if (!endAt) return true;
  const endMs = Date.parse(endAt);
  return Number.isFinite(endMs) && nowMs < endMs;
}

export function clampLaunchEnrollmentCount(count: number | null | undefined) {
  return Math.min(Math.max(count ?? 0, 0), LAUNCH_CAMPAIGN_LIMIT);
}

export function isLaunchCampaignSoldOut(count: number | null | undefined) {
  return clampLaunchEnrollmentCount(count) >= LAUNCH_CAMPAIGN_LIMIT;
}
