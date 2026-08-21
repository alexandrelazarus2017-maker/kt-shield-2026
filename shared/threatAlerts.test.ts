import { describe, expect, it } from "vitest";
import { normalizeThreatArtifact } from "./aiPilot";
import { buildDefensiveAlert } from "./threatAlerts";

describe("defensive threat alerts", () => {
  it("creates an attributed human-review alert without production action", () => {
    const artifact = normalizeThreatArtifact({ source: "CISC", sourceUrl: "https://www.gov.br/cisc/alerta", title: "WhatsApp phishing", summary: "Public alert about fake payment pages.", publishedAt: null });
    const alert = buildDefensiveAlert(artifact, ["channel:whatsapp", "payment:pix"]);
    expect(alert.source).toBe("CISC");
    expect(alert.humanReviewRequired).toBe(true);
    expect(alert.changesProductionAutomatically).toBe(false);
    expect(alert.message).toContain("não confirma");
  });
});
