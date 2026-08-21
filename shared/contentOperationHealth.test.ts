import { describe, expect, it } from "vitest";
import { getContentOperationHealth } from "./contentOperationHealth";

describe("saúde da operação editorial", () => {
  it("sinaliza callback cron pendente sem liberar publicação", () => {
    expect(getContentOperationHealth({ operation: { enabled: true, automaticPublicationAuthorized: false, lastRunAt: null }, packages: [] })).toMatchObject({ tone: "warning", label: "Aguardando retorno autenticado da próxima janela" });
  });

  it("prioriza revisão humana para pacotes completos", () => {
    expect(getContentOperationHealth({ operation: { enabled: true, automaticPublicationAuthorized: false, lastRunAt: new Date() }, packages: [{ status: "ready_for_review" }] })).toMatchObject({ tone: "ready", label: "1 pacote(s) aguardando revisão" });
  });
});
