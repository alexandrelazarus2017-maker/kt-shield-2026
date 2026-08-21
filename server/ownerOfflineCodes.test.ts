import { describe, expect, it } from "vitest";
import { formatOfflineRecoveryCode, generateOfflineRecoveryCodes } from "./ownerOfflineCodes";

describe("códigos offline do proprietário", () => {
  it("formata cada código em oito dígitos sem expor contexto de conta", () => {
    expect(formatOfflineRecoveryCode(42)).toBe("0000-0042");
  });

  it("gera a quantidade solicitada de códigos únicos", () => {
    const values = [1, 1, 2, 3, 4];
    const codes = generateOfflineRecoveryCodes(4, () => values.shift() ?? 5);
    expect(codes).toEqual(["0000-0001", "0000-0002", "0000-0003", "0000-0004"]);
  });

  it("rejeita contagens fora do limite seguro", () => {
    expect(() => generateOfflineRecoveryCodes(0)).toThrow("between 1 and 20");
    expect(() => generateOfflineRecoveryCodes(21)).toThrow("between 1 and 20");
  });
});
