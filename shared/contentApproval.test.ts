import { describe, expect, it } from "vitest";
import { canTransitionContentPackage, hasValidEditorialApproval } from "./contentApproval";

describe("aprovação editorial", () => {
  it("impede publicação direta sem revisão do proprietário", () => {
    expect(canTransitionContentPackage("ready_for_review", "published")).toBe(false);
    expect(canTransitionContentPackage("queued", "publishing")).toBe(false);
    expect(canTransitionContentPackage("ready_for_review", "approved")).toBe(true);
  });

  it("só reconhece aprovação ativa com prazo não expirado", () => {
    const now = new Date("2026-08-19T06:00:00.000Z");
    expect(hasValidEditorialApproval({
      status: "approved",
      approvalRequired: true,
      approvedAt: new Date("2026-08-19T05:55:00.000Z"),
      approvalExpiresAt: new Date("2026-08-19T06:10:00.000Z"),
      now,
    })).toBe(true);
    expect(hasValidEditorialApproval({
      status: "approved",
      approvalRequired: true,
      approvedAt: new Date("2026-08-19T05:55:00.000Z"),
      approvalExpiresAt: new Date("2026-08-19T05:59:59.000Z"),
      now,
    })).toBe(false);
  });
});
