import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./OwnerLogin.tsx", import.meta.url), "utf8");

describe("OwnerLogin / entrega de desafio", () => {
  it("mantém a senha geral orientada e não abre a etapa de código quando o Gmail não entrega", () => {
    expect(source).toContain("deliveryReadiness");
    expect(source).toContain('if (result.deliveryState !== "sent")');
    expect(source).toContain("setPreparedChallenge(null)");
    expect(source).toContain("Não insira um código");
    expect(source).toContain("senha geral de contingência permanece aceita");
  });

  it("desabilita a solicitação quando a configuração Gmail não está disponível", () => {
    expect(source).toContain("deliveryReadiness?.configured === false");
    expect(source).toContain("A entrega Gmail não está configurada");
  });
});
