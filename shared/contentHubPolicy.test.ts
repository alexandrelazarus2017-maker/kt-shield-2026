import { describe, expect, it } from "vitest";
import { getContentPackageValidationError } from "./contentHubPolicy";

const images = [
  { assetType: "image" as const, position: 1, hasNarration: false, isInteractiveEducational: false },
  { assetType: "image" as const, position: 2, hasNarration: false, isInteractiveEducational: false },
  { assetType: "image" as const, position: 3, hasNarration: false, isInteractiveEducational: false },
];
const video = { assetType: "video" as const, position: 1, hasNarration: true, isInteractiveEducational: true };

describe("política de pacotes da central de conteúdos", () => {
  it("aceita três imagens e um vídeo complementar em todas as janelas", () => {
    for (const slot of ["morning", "midday", "evening", "night"] as const) {
      expect(getContentPackageValidationError({ slot, assets: [...images, video], channels: ["instagram", "facebook"] })).toBeNull();
    }
  });

  it("exige as três posições de imagem", () => {
    expect(getContentPackageValidationError({ slot: "midday", assets: [images[0], images[2], { assetType: "image", position: 3 }], channels: ["instagram"] })).toContain("posições 1, 2 e 3");
  });

  it("rejeita pacote sem vídeo e canais duplicados", () => {
    expect(getContentPackageValidationError({ slot: "evening", assets: images, channels: ["instagram"] })).toContain("exatamente um vídeo curto");
    expect(getContentPackageValidationError({ slot: "night", assets: [...images, video], channels: ["instagram", "instagram"] })).toContain("apenas uma vez");
  });

  it("rejeita múltiplos vídeos mesmo quando as três imagens estão presentes", () => {
    expect(getContentPackageValidationError({
      slot: "morning",
      assets: [...images, video, { ...video, position: 2 }],
      channels: ["instagram"],
    })).toContain("exatamente um vídeo curto");
  });

  it("rejeita vídeo sem locução ou matéria interativa educativa", () => {
    expect(getContentPackageValidationError({ slot: "morning", assets: [...images, { ...video, hasNarration: false }], channels: ["instagram"] })).toContain("locução educativa");
    expect(getContentPackageValidationError({ slot: "morning", assets: [...images, { ...video, isInteractiveEducational: false }], channels: ["instagram"] })).toContain("matéria interativa educativa");
  });
});
