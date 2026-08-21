export type DraftStatus = "draft" | "ready_for_review" | "approved" | "published";

export type ContentDraft = {
  id: string;
  channel: "instagram" | "facebook" | "linkedin" | "whatsapp" | "site";
  format: "video" | "image" | "carousel" | "article" | "checklist";
  title: string;
  body: string;
  cta: string;
  status: DraftStatus;
  sourceUrls: string[];
  requiresHumanApproval: true;
  canPublishAutomatically: false;
  createdAt: string;
};

export function buildContentDraft(input: Omit<ContentDraft, "status" | "requiresHumanApproval" | "canPublishAutomatically" | "createdAt"> & { createdAt?: string }): ContentDraft {
  return {
    ...input,
    status: "draft",
    requiresHumanApproval: true,
    canPublishAutomatically: false,
    createdAt: input.createdAt ?? new Date().toISOString(),
    sourceUrls: Array.from(new Set(input.sourceUrls)).filter(Boolean).slice(0, 8),
  };
}

export function canAdvanceDraft(status: DraftStatus, next: DraftStatus) {
  const transitions: Record<DraftStatus, DraftStatus[]> = {
    draft: ["ready_for_review"],
    ready_for_review: ["approved", "draft"],
    approved: ["published", "draft"],
    published: [],
  };
  return transitions[status].includes(next);
}
