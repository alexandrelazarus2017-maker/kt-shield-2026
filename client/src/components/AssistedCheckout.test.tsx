import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./AssistedCheckout.tsx", import.meta.url), "utf8");
const homeSource = readFileSync(new URL("../pages/Home.tsx", import.meta.url), "utf8");

describe("AssistedCheckout", () => {
  it("prepares the visual contracting flow without creating customers or payments", () => {
    expect(source).toContain("CHECKOUT / MÉTODOS PREVISTOS");
    expect(source).toContain("Aguardando teste real para ativar");
    expect(source).toContain("Nenhum cliente é cadastrado");
    expect(source).not.toContain("fetch(");
    expect(source).not.toContain("createEnrollmentIntent");
  });

  it("removes public client-registration entry points from the homepage", () => {
    expect(homeSource).not.toContain('href="/minha-avaliacao"');
    expect(homeSource).toContain("Ver planos");
  });
});
