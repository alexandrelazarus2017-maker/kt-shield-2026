export type SanitizedEditorialBrief = {
  theme: string;
  objective: string;
  fictionalScenario: string;
  institutionalTone: string;
  languageLimits: string[];
  prohibitedElements: string[];
};

const restrictedFieldPattern = /(signal|threshold|confidence|source|customer|client|merchant|transaction|payload|algorithm|rule|token|credential|email|phone|ip|device)/i;

function normalizeList(values: string[]) {
  return Array.from(new Set(values.map((value) => value.trim()).filter(Boolean))).slice(0, 16);
}

/** Rejects technical or identifying fields before a brief can cross into editorial execution. */
export function getEditorialBriefSanitizationError(input: Record<string, unknown>): string | null {
  for (const key of Object.keys(input)) {
    if (!(key in { theme: true, objective: true, fictionalScenario: true, institutionalTone: true, languageLimits: true, prohibitedElements: true })) {
      return `Campo não permitido no brief editorial: ${key}.`;
    }
    if (restrictedFieldPattern.test(key)) return `Campo restrito não permitido no brief editorial: ${key}.`;
  }
  const textFields = [input.theme, input.objective, input.fictionalScenario, input.institutionalTone];
  if (textFields.some((value) => typeof value !== "string" || !value.trim())) return "O brief editorial exige campos narrativos não vazios.";
  if (!Array.isArray(input.languageLimits) || !Array.isArray(input.prohibitedElements)) return "O brief editorial exige limites de linguagem e elementos proibidos.";
  return null;
}

/** Returns a new object containing only sanctioned editorial material. */
export function sanitizeEditorialBrief(input: Record<string, unknown>): SanitizedEditorialBrief {
  const error = getEditorialBriefSanitizationError(input);
  if (error) throw new Error(error);
  return {
    theme: String(input.theme).trim().slice(0, 180),
    objective: String(input.objective).trim().slice(0, 500),
    fictionalScenario: String(input.fictionalScenario).trim().slice(0, 4000),
    institutionalTone: String(input.institutionalTone).trim().slice(0, 120),
    languageLimits: normalizeList(input.languageLimits as string[]),
    prohibitedElements: normalizeList(input.prohibitedElements as string[]),
  };
}
