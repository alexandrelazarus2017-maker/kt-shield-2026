import { describe, expect, it } from "vitest";
import { buildContentDraft, canAdvanceDraft } from "./contentDraft";

describe("content draft workflow", () => {
  it("creates a deduplicated draft requiring human approval", () => {
    const draft = buildContentDraft({
      id: "campaign-01",
      channel: "instagram",
      format: "image",
      title: "Sinais antes da perda",
      body: "Conteúdo educativo sobre revisão de risco.",
      cta: "Conhecer o Teste de Stress",
      sourceUrls: ["https://example.com", "https://example.com"],
      createdAt: "2026-08-16T00:00:00.000Z",
    });
    expect(draft.status).toBe("draft");
    expect(draft.requiresHumanApproval).toBe(true);
    expect(draft.canPublishAutomatically).toBe(false);
    expect(draft.sourceUrls).toHaveLength(1);
  });

  it("allows review progression but not skipping approval", () => {
    expect(canAdvanceDraft("draft", "ready_for_review")).toBe(true);
    expect(canAdvanceDraft("draft", "published")).toBe(false);
    expect(canAdvanceDraft("approved", "published")).toBe(true);
  });

  it("permite devolução para rascunho e impede alterar item já publicado", () => {
    expect(canAdvanceDraft("ready_for_review", "draft")).toBe(true);
    expect(canAdvanceDraft("approved", "draft")).toBe(true);
    expect(canAdvanceDraft("published", "draft")).toBe(false);
    expect(canAdvanceDraft("published", "ready_for_review")).toBe(false);
  });
});
