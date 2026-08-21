import { describe, expect, it } from "vitest";
import { getInternalInteractiveVideoValidationError } from "./interactiveVideoPolicy";

const candidate = {
  videoKey: "ktshield-interativo-01",
  title: "Prevenção educativa",
  description: "Cenário educativo e interativo sobre segurança em e-commerce.",
  storageUrl: "/manus-storage/ktshield-internal.mp4",
  durationSeconds: 16,
  hasNarration: true,
  isInteractiveEducational: true,
};

describe("política de vídeos interativos internos", () => {
  it("aceita somente vídeo interno com locução e matéria educativa", () => {
    expect(getInternalInteractiveVideoValidationError(candidate)).toBeNull();
  });

  it("bloqueia fonte externa, ausência de locução e ausência de matéria interativa", () => {
    expect(getInternalInteractiveVideoValidationError({ ...candidate, storageUrl: "https://example.com/video.mp4" })).toContain("armazenamento interno");
    expect(getInternalInteractiveVideoValidationError({ ...candidate, hasNarration: false })).toContain("locução");
    expect(getInternalInteractiveVideoValidationError({ ...candidate, isInteractiveEducational: false })).toContain("matéria interativa");
  });
});
