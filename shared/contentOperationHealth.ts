export type ContentOperationHealthInput = {
  operation: { enabled: boolean; automaticPublicationAuthorized: boolean; lastRunAt: Date | string | null } | null;
  packages: Array<{ status: string }>;
};

export function getContentOperationHealth(input: ContentOperationHealthInput) {
  const pendingReview = input.packages.filter((item) => item.status === "ready_for_review").length;
  const drafts = input.packages.filter((item) => item.status === "draft").length;
  if (!input.operation) return { tone: "neutral" as const, label: "Operação ainda não registrada", detail: "Registre a política antes de acompanhar a próxima janela." };
  if (!input.operation.enabled) return { tone: "warning" as const, label: "Preparação interna suspensa", detail: "Nenhuma janela pode criar rascunho até a operação ser habilitada." };
  if (!input.operation.lastRunAt) return { tone: "warning" as const, label: "Aguardando retorno autenticado da próxima janela", detail: "A agenda está ativa, mas ainda não há registro concluído pelo callback cron." };
  if (pendingReview > 0) return { tone: "ready" as const, label: `${pendingReview} pacote(s) aguardando revisão`, detail: "Aprovação humana continua obrigatória; não existe publicação automática." };
  if (drafts > 0) return { tone: "neutral" as const, label: `${drafts} pacote(s) em rascunho`, detail: "Complete ativos reais e aguarde a validação antes de encaminhar para revisão." };
  return { tone: "ready" as const, label: "Última janela registrada", detail: "Nenhuma entrega externa é criada sem aprovação humana válida." };
}
