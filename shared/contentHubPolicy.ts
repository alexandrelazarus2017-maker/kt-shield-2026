export type ContentHubSlot = "morning" | "midday" | "evening" | "night";
export type ContentHubAsset = { assetType: "image" | "video"; position: number; hasNarration?: boolean; isInteractiveEducational?: boolean };

export function getContentPackageValidationError(input: {
  slot: ContentHubSlot;
  assets: ContentHubAsset[];
  channels: string[];
}): string | null {
  const images = input.assets.filter((asset) => asset.assetType === "image");
  const videos = input.assets.filter((asset) => asset.assetType === "video");
  const videoCount = videos.length;
  const expectedImagePositions = [1, 2, 3];
  const imagePositions = images.map((asset) => asset.position).sort((a, b) => a - b);

  if (images.length !== 3 || imagePositions.some((position, index) => position !== expectedImagePositions[index])) {
    return "Cada pacote exige exatamente três imagens, nas posições 1, 2 e 3.";
  }
  if (videoCount !== 1) {
    return "Cada pacote exige exatamente um vídeo curto complementar.";
  }
  const [video] = videos;
  if (!video?.hasNarration) {
    return "Todo vídeo exige locução educativa coerente com o KT-Shield 2026.";
  }
  if (!video.isInteractiveEducational) {
    return "Todo vídeo exige matéria interativa educativa coerente com o KT-Shield 2026.";
  }
  if (new Set(input.channels).size !== input.channels.length) {
    return "Cada canal pode aparecer apenas uma vez por pacote.";
  }
  return null;
}
