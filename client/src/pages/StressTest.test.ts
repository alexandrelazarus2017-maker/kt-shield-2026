import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const pageSource = readFileSync(resolve(process.cwd(), "client/src/pages/StressTest.tsx"), "utf8");

describe("StressTest page contract", () => {
  it("uses authenticated server-side start and status procedures", () => {
    expect(pageSource).toContain("trpc.stressTest.status.useQuery");
    expect(pageSource).toContain("trpc.stressTest.report.useQuery");
    expect(pageSource).toContain("trpc.stressTest.start.useMutation");
    expect(pageSource).toContain("startLogin()");
  });

  it("communicates the two-hour server-side expiry without promising a paid activation", () => {
    expect(pageSource).toContain("Teste de Stress · 2 horas");
    expect(pageSource).toContain("expira no servidor após duas horas");
    expect(pageSource).toContain("Não inicia cobrança, não ativa assinatura");
    expect(pageSource).toContain("não habilita contratação, cobrança, pagamento ou integração externa");
    expect(pageSource).not.toContain("configuração Advantage");
    expect(pageSource).not.toContain("confirmação oficial de pagamento");
  });

  it("renders a cautious, evidence-limited verification report instead of a detection promise", () => {
    expect(pageSource).toContain("Retorno verificável da avaliação");
    expect(pageSource).toContain("Evidências processadas");
    expect(pageSource).toContain("nenhuma fonte autorizada estiver conectada");
  });
});
