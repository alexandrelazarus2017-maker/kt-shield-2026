export const contentPackageStatuses = [
  "draft",
  "queued",
  "ready",
  "ready_for_review",
  "approved",
  "rejected",
  "expired",
  "publishing",
  "published",
  "partial",
  "blocked",
  "failed",
] as const;

export type ContentPackageStatus = (typeof contentPackageStatuses)[number];

const transitions: Record<ContentPackageStatus, readonly ContentPackageStatus[]> = {
  draft: ["queued", "ready_for_review", "blocked", "failed"],
  queued: ["draft", "ready", "ready_for_review", "blocked", "failed"],
  ready: ["draft", "ready_for_review", "blocked", "failed"],
  ready_for_review: ["draft", "approved", "rejected", "blocked", "failed"],
  approved: ["ready_for_review", "expired", "publishing", "blocked", "failed"],
  rejected: ["draft"],
  expired: ["ready_for_review", "draft"],
  publishing: ["published", "partial", "blocked", "failed"],
  published: [],
  partial: [],
  blocked: ["draft", "ready_for_review"],
  failed: ["draft", "ready_for_review"],
};

export function canTransitionContentPackage(from: ContentPackageStatus, to: ContentPackageStatus) {
  return transitions[from].includes(to);
}

export function hasValidEditorialApproval(input: {
  status: ContentPackageStatus;
  approvalRequired: boolean;
  approvedAt: Date | null;
  approvalExpiresAt: Date | null;
  now?: Date;
}) {
  if (!input.approvalRequired) return false;
  if (input.status !== "approved" || !input.approvedAt || !input.approvalExpiresAt) return false;
  return input.approvalExpiresAt.getTime() > (input.now ?? new Date()).getTime();
}
