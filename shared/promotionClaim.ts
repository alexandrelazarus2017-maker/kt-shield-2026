import { LAUNCH_LIMIT } from "./billing";

/** The immutable database insertion order is the 2026 campaign priority. */
export function isLaunchPromotionClaimEligible(claimSequence: number) {
  return Number.isInteger(claimSequence) && claimSequence > 0 && claimSequence <= LAUNCH_LIMIT;
}
