import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./Contract.tsx", import.meta.url), "utf8");

describe("rota pública de pré-lançamento", () => {
  it("declara o estágio supervisionado e mantém o lançamento comercial bloqueado", () => {
    expect(source).toContain("Pré-lançamento supervisionado");
    expect(source).toContain("Lançamento comercial bloqueado");
    expect(source).toContain("não habilita adesão");
  });

  it("não expõe preço, cobrança ou checkout no documento público", () => {
    expect(source).not.toContain("R$ 50,00");
    expect(source).not.toContain("R$ 249,99");
    expect(source).not.toContain("plano escolhido no checkout");
    expect(source).not.toContain("Data de cobrança");
  });
});
