import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");

describe("Home / perfil comercial supervisionado", () => {
  it("apresenta propostas e Showcase comercial sem habilitar cobrança real", () => {
    expect(source).toContain("Começar o Teste de Stress");
    expect(source).toContain("Descubra o risco antes que ele vire");
    expect(source).toContain("perda.</span>");
    expect(source).toContain("Tecnologia, segurança e eficiência de custos para a sua empresa.");
    expect(source).toContain("Começar o Teste de Stress");
    expect(source).toContain("Fazer o teste");
    expect(source).toContain("Operação monitorada");
    expect(source).toContain("Dados + contexto");
    expect(source).toContain("Risco antes da perda");
    expect(source).toContain("Pré-lançamento comercial");
    expect(source).toContain("KT-Shield Secure Showcase");
    expect(source).toContain("Plano de Ação Comercial");
    expect(source).toContain("Planos de assinatura");
    expect(source).toContain("Standard");
    expect(source).toContain("Professional");
    expect(source).toContain("Advantage");
    expect(source).toContain("R$ 50,00");
    expect(source).toContain("Cobranças, checkout e ativação financeira continuam condicionados");
  });

  it("não inicia checkout, cobrança ou integração de pagamento pela página inicial", () => {
    expect(source).not.toContain("createEnrollmentIntent");
    expect(source).not.toContain("buildAssistedCheckoutMessage");
    expect(source).not.toContain("window.location.assign");
  });
});
