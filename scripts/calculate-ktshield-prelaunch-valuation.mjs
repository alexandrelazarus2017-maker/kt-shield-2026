const scenarios = [
  { name: "Piso de liquidez", rebuildHours: 1200, blendedRateBrl: 70, readinessFactor: 0.65, documentationAndAssetsBrl: 25000 },
  { name: "Faixa negociável", rebuildHours: 2000, blendedRateBrl: 85, readinessFactor: 0.72, documentationAndAssetsBrl: 35000 },
  { name: "Teto estratégico condicionado", rebuildHours: 3000, blendedRateBrl: 100, readinessFactor: 0.8, documentationAndAssetsBrl: 50000 },
];

const values = scenarios.map((scenario) => {
  const replacementCostBrl = scenario.rebuildHours * scenario.blendedRateBrl;
  const adjustedTechnologyValueBrl = replacementCostBrl * scenario.readinessFactor;
  const indicativeAssetValueBrl = adjustedTechnologyValueBrl + scenario.documentationAndAssetsBrl;
  return { ...scenario, replacementCostBrl, adjustedTechnologyValueBrl, indicativeAssetValueBrl };
});

console.log(JSON.stringify({
  asOf: "2026-08-20",
  currency: "BRL",
  method: "replacement_cost_adjusted_for_prelaunch_readiness",
  values,
}, null, 2));
