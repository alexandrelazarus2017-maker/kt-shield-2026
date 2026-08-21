import { createHash } from "node:crypto";
import type { MinimizedThreatEvent, ThreatArtifact } from "./aiPilot";

function normalizedSource(source: string) {
  return source.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "public";
}

/**
 * Converts a public advisory into a deliberately non-customer, minimized event.
 * It does not represent a transaction, person, merchant, or fraud conclusion.
 */
export function buildPublicThreatAnalysisInput(artifact: ThreatArtifact): MinimizedThreatEvent {
  const digest = createHash("sha256").update(artifact.fingerprint).digest("hex").slice(0, 32);
  const paymentMethod = artifact.category === "pix" ? "pix"
    : artifact.category === "boleto" ? "boleto"
      : artifact.category === "card" || artifact.category === "chargeback" ? "card"
        : "unknown";

  return {
    eventId: `public-${digest}`,
    merchantKey: "public-threat-intelligence",
    amountBand: "none",
    currency: "N/A",
    paymentMethod,
    providerState: "unknown",
    velocityBand: "none",
    technicalSignals: [`source:${normalizedSource(artifact.source)}`, `category:${artifact.category}`, "public:advisory"],
    deliveryMismatch: false,
  };
}
