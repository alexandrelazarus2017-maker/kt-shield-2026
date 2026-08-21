export type ExposureAsset = {
  assetId: string;
  label: string;
  product: string;
  version?: string;
  internetExposed?: boolean;
};

export type PublicVulnerabilitySignal = {
  identifier: string;
  title: string;
  sourceUrl: string;
  publishedAt?: string;
  knownExploited?: boolean;
  affectedProducts?: string[];
};

export function buildExposureBrief(assets: ExposureAsset[], signals: PublicVulnerabilitySignal[]) {
  const safeAssets = assets.map((asset) => ({
    assetId: asset.assetId.trim().slice(0, 80),
    label: asset.label.trim().slice(0, 120),
    product: asset.product.trim().slice(0, 120),
    version: asset.version?.trim().slice(0, 80) ?? null,
    internetExposed: asset.internetExposed === true,
  }));
  const safeSignals = signals.filter((signal) => /^https:\/\//.test(signal.sourceUrl)).map((signal) => ({
    identifier: signal.identifier.trim().slice(0, 80),
    title: signal.title.trim().slice(0, 240),
    sourceUrl: signal.sourceUrl,
    publishedAt: signal.publishedAt ?? null,
    knownExploited: signal.knownExploited === true,
    affectedProducts: (signal.affectedProducts ?? []).slice(0, 20).map((item) => item.trim().slice(0, 120)),
  }));
  const matches = safeSignals.flatMap((signal) => safeAssets.filter((asset) => signal.affectedProducts.some((product) => product.toLowerCase().includes(asset.product.toLowerCase()) || asset.product.toLowerCase().includes(product.toLowerCase()))).map((asset) => ({
    assetId: asset.assetId,
    identifier: signal.identifier,
    priority: signal.knownExploited || asset.internetExposed ? "review-now" as const : "review",
    reason: signal.knownExploited ? "Fonte pública indica exploração conhecida" : "Correspondência de produto requer revisão",
  })));
  return {
    assets: safeAssets,
    signals: safeSignals,
    matches,
    disclaimer: "Resumo defensivo baseado em fontes públicas e inventário informado; não é varredura, exploração, prova de vulnerabilidade ou instrução de ataque.",
    externalActions: [] as string[],
  };
}
