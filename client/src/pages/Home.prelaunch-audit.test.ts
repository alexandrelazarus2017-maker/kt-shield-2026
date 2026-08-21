import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");

describe("Home / apresentação comercial supervisionada", () => {
  it("restaura planos e preços sem reintroduzir intenção financeira automática", () => {
    expect(source).toContain("SUBSCRIPTION_PLANS");
    expect(source).toContain("R$ 100,00");
    expect(source).toContain("R$ 199,99/mês");
    expect(source).toContain("R$ 249,99/mês");
    expect(source).toContain("Solicitar contratação assistida");
    expect(source).not.toContain("createEnrollmentIntent");
    expect(source).not.toContain("buildAssistedCheckoutMessage");
  });

  it("mantém o Showcase comercial supervisionado sem catálogo ou checkout automático", () => {
    expect(source).toContain("KT-Shield Secure Showcase");
    expect(source).toContain("Consultar participação no Showcase");
    expect(source).toContain("Sinais em ambiente privado");
    expect(source).not.toContain("createEnrollmentIntent");
    expect(source).not.toContain("window.location.assign");
  });
});
