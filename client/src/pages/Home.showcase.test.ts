import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const showcaseStart = homeSource.indexOf('id="showcase"');
const showcaseEnd = homeSource.indexOf('id="beneficios"');
const showcaseSource = homeSource.slice(showcaseStart, showcaseEnd);

describe("Home / pré-lançamento supervisionado", () => {
  it("restaura a apresentação comercial sem criar intenção financeira automática", () => {
    expect(homeSource).not.toContain("COMMERCIAL_LAUNCH_ENABLED");
    expect(homeSource).not.toContain("DIRECT_SIGNUP_PLANS");
    expect(homeSource).not.toContain("createEnrollmentIntent");
    expect(homeSource).toContain('id="pre-lancamento"');
    expect(homeSource).toContain("Propostas comerciais em preparação.");
    expect(homeSource).toContain("Cobranças, checkout e ativação financeira continuam condicionados");
    expect(homeSource).toContain("Avaliação controlada");
    expect(homeSource).toContain('id="assine"');
    expect(homeSource).toContain("Standard");
    expect(homeSource).toContain("Professional");
    expect(homeSource).toContain("Advantage");
    expect(homeSource).not.toContain("Nenhum preço, plano ou condição comercial é considerado nesta etapa.");
    expect(homeSource).not.toContain('id="roi"');
    expect(homeSource).not.toContain('href="#roi"');
    expect(homeSource).not.toContain("Calculadora ROI");
    expect(homeSource).not.toContain("calculateRoi");
  });

  it("remove o cadastro público de cliente e não expõe o método proprietário", () => {
    expect(homeSource).not.toContain("Minha avaliação");
    expect(homeSource).not.toContain('href="/minha-avaliacao"');
    expect(homeSource).toContain("Ver planos");
    expect(homeSource).not.toContain("Entender o método");
    expect(homeSource).not.toContain("separar sinal de ruído");
    expect(homeSource).not.toContain('id="metodo"');
  });

  it("descreve o Teste de Stress como avaliação cautelosa, sem prometer prevenção", () => {
    expect(homeSource).toContain("Avaliação controlada · 2 horas · gratuita");
    expect(homeSource).toContain("Relatório com escopo e limites");
    expect(homeSource).toContain("as evidências autorizadas processadas, as incertezas e as recomendações cautelosas");
    expect(homeSource).toContain("A avaliação não identifica pessoas, não decide transações e não garante prevenção de fraudes.");
    expect(homeSource).not.toContain("Sistema pronto para avaliar");
  });

  it("expõe o pré-lançamento comercial de forma explícita, sem habilitar cobrança real", () => {
    expect(homeSource).toContain("Pré-lançamento comercial");
    expect(homeSource).toContain("Descubra o risco antes que ele vire");
    expect(homeSource).toContain("Propostas comerciais em preparação.");
    expect(homeSource).toContain("Cobranças, checkout e ativação financeira continuam condicionados");
    expect(homeSource).toContain("Começar o Teste de Stress");
    expect(homeSource).toContain("Fazer o teste");
  });

  it("mantém contatos oficiais e um Showcase comercial sem dados de risco de clientes", () => {
    expect(homeSource).toContain("facebook.com/KingstechTechnologyAndSecurity");
    expect(homeSource).toContain("wa.me/5537998389993");
    expect(homeSource).toContain("kingstachalexandre@gmail.com");
    expect(homeSource).toContain("CNPJ 67.122.880/0001-40");
    expect(showcaseSource).toContain("SHOWCASE / BETA");
    expect(showcaseSource).toContain("Proteção privada.");
    expect(showcaseSource).toContain("Consultar participação no Showcase");
    expect(showcaseSource).not.toContain("showcaseListings.length > 0");
    expect(showcaseSource).not.toContain("riskScore");
    expect(showcaseSource).not.toContain("buyerAddress");
    expect(showcaseSource).not.toContain("tenantKey");
  });
});
