import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./ContentHub.tsx", import.meta.url), "utf8");

describe("central de conteúdos", () => {
  it("uses the owner-only approval contract and exposes the required media policy", () => {
    expect(source).toContain("trpc.contentHub.adminSnapshot.useQuery()");
    expect(source).toContain("trpc.contentHub.createPackage.useMutation");
    expect(source).toContain("trpc.contentHub.approvePackage.useMutation");
    expect(source).toContain("trpc.contentHub.rejectPackage.useMutation");
    expect(source).toContain("automaticPublicationAuthorized: false");
    expect(source).toContain("enabled: true");
    expect(source).toContain("videoRequiredEveryWindow: true");
    expect(source).toContain("Vídeo curto obrigatório em todas as janelas");
    expect(source).toContain("Console do proprietário");
    expect(source).toContain("Aprovar não publica");
    expect(source).toContain("trpc.ownerConsole.recoveryStatus.useQuery");
    expect(source).toContain("Cinco fatores independentes");
    expect(source).toContain("trpc.ownerConsole.threatIntelligenceStatus.useQuery");
    expect(source).toContain("Inteligência pública isolada");
    expect(source).toContain("Ele não cria registros de risco restritos, briefs, pacotes, entregas ou publicações.");
    expect(source).toContain("Desabilitada por segurança");
    expect(source).toContain("trpc.ownerConsole.launchReadiness.useQuery");
    expect(source).toContain("Prontidão de lançamento comercial");
    expect(source).toContain("Lançamento comercial bloqueado");
    expect(source).toContain("Esta área não inicia checkout, cobrança, processamento, mudança de domínio ou ativação de integração.");
  });

  it("does not present payments or automatic checkout controls", () => {
    expect(source).not.toContain("Mercado Pago");
    expect(source).not.toContain("trpc.enrollment.createProviderCheckout");
    expect(source).not.toContain("setPackageStatus.useMutation");
  });
});
