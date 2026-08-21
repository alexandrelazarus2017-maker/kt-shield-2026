import { describe, expect, it } from "vitest";
import { buildExposureBrief } from "./exposureBrief";

describe("KT-Exposure Brief", () => {
  it("matches public vulnerability signals to a minimized asset inventory", () => {
    const result = buildExposureBrief(
      [{ assetId: "srv-1", label: "Loja", product: "Example CMS", version: "1.2", internetExposed: true }],
      [{ identifier: "CVE-2026-0001", title: "Example CMS issue", sourceUrl: "https://example.gov/cve/1", knownExploited: true, affectedProducts: ["Example CMS"] }],
    );
    expect(result.matches).toEqual([{ assetId: "srv-1", identifier: "CVE-2026-0001", priority: "review-now", reason: "Fonte pública indica exploração conhecida" }]);
  });

  it("rejects non-HTTPS source signals and avoids sensitive payloads", () => {
    const result = buildExposureBrief(
      [{ assetId: "a", label: "A", product: "Product", version: "secret-token" }],
      [{ identifier: "X", title: "x", sourceUrl: "http://unsafe.example" }],
    );
    expect(result.signals).toHaveLength(0);
    expect(JSON.stringify(result)).not.toMatch(/password|access[_-]?token|api[_-]?key|BEGIN PRIVATE KEY/i);
  });

  it("does not scan, exploit or change systems", () => {
    const result = buildExposureBrief([], []);
    expect(result.externalActions).toEqual([]);
    expect(result.disclaimer).toContain("não é varredura");
  });
});
