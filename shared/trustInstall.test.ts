import { describe, expect, it } from "vitest";
import { reviewTrustInstallText } from "./trustInstall";

describe("KT-Trust Install", () => {
  it("flags pressure, permissions, credentials and links without opening them", () => {
    const result = reviewTrustInstallText("Atualização obrigatória: baixe agora este APK, acesse o link e informe seu token. O app pede acesso ao microfone.");
    expect(result.signals.map((item) => item.signal)).toEqual(expect.arrayContaining(["download-pressure", "unknown-source", "credential-request", "link-present", "permission-risk"]));
    expect(result.severity).toBe("review-now");
    expect(result.externalActions).toEqual([]);
  });

  it("does not retain secrets or execute external actions", () => {
    const result = reviewTrustInstallText("Login: pessoa@example.com senha=segredo123 token=abc");
    expect(result.externalActions).toEqual([]);
    expect(result.recommendation).toContain("não informe credenciais");
    expect(result.disclaimer).toContain("não abre links");
    expect(JSON.stringify(result)).not.toContain("segredo123");
  });

  it("does not certify an apparently official source", () => {
    const result = reviewTrustInstallText("Baixe pelo site oficial gov.br");
    expect(result.signals.map((item) => item.signal)).toContain("official-source");
    expect(result.disclaimer).toContain("não certifica autenticidade");
    expect(result.recommendation).toContain("confirme a origem");
  });
});
