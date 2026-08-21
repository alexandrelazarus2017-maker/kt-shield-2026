import { describe, expect, it } from "vitest";
import { getEditorialBriefSanitizationError, sanitizeEditorialBrief } from "./editorialSanitization";

const safeBrief = {
  theme: "Atenção aos detalhes na jornada de compra online",
  objective: "Promover reflexão educativa e institucional sem alegações de resultado.",
  fictionalScenario: "Uma operação fictícia organiza informações antes de confirmar uma etapa digital.",
  institutionalTone: "calmo, educativo e institucional",
  languageLimits: ["linguagem probabilística", "sem acusação"],
  prohibitedElements: ["preço", "URL", "promessa de prevenção"],
};

describe("sanitização de brief editorial", () => {
  it("mantém somente a narrativa autorizada para execução editorial", () => {
    const sanitized = sanitizeEditorialBrief(safeBrief);
    expect(sanitized).toEqual(safeBrief);
    expect(Object.keys(sanitized)).not.toContain("technicalSignals");
  });

  it("rejeita sinais, fontes, limiares e dados de cliente no limite entre domínios", () => {
    expect(getEditorialBriefSanitizationError({ ...safeBrief, technicalSignals: ["ip-reused"] })).toContain("technicalSignals");
    expect(getEditorialBriefSanitizationError({ ...safeBrief, sourceUrl: "https://example.test" })).toContain("sourceUrl");
    expect(getEditorialBriefSanitizationError({ ...safeBrief, confidencePercent: 95 })).toContain("confidencePercent");
    expect(getEditorialBriefSanitizationError({ ...safeBrief, customerId: "customer-1" })).toContain("customerId");
  });

  it("deduplica limites sem transportar outro conteúdo do registro restrito", () => {
    const sanitized = sanitizeEditorialBrief({ ...safeBrief, languageLimits: ["sem acusação", " sem acusação "] });
    expect(sanitized.languageLimits).toEqual(["sem acusação"]);
  });
});
