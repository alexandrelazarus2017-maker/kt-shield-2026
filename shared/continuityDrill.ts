export type ContinuityScenario = "ransomware" | "cloud-outage" | "payment-outage" | "key-person-unavailable";

export type ContinuityStep = {
  scenario: ContinuityScenario;
  step: number;
  prompt: string;
  ownerRole: string;
  evidence: string;
};

const prompts: Record<ContinuityScenario, string[]> = {
  ransomware: ["Quais serviços críticos seriam isolados?", "Quem comunica a liderança e o jurídico?", "Qual backup conhecido seria validado antes de restauração?"],
  "cloud-outage": ["Quais funções essenciais continuam sem o provedor?", "Qual canal alternativo de comunicação está definido?", "Quem registra o horário, impacto e recuperação?"],
  "payment-outage": ["Como o atendimento informa indisponibilidade sem prometer prazo?", "Quais pedidos ficam pendentes sem duplicar cobrança?", "Quem reconcilia eventos quando o provedor retornar?"],
  "key-person-unavailable": ["Qual função precisa de substituto designado?", "Onde está o procedimento aprovado e minimizado?", "Quem confirma a retomada sem usar credenciais compartilhadas?"],
};

export function createContinuityDrill(scenario: ContinuityScenario, ownerRole = "responsável designado") {
  const steps: ContinuityStep[] = prompts[scenario].map((prompt, index) => ({
    scenario,
    step: index + 1,
    prompt,
    ownerRole: ownerRole.slice(0, 120),
    evidence: "Registrar resposta, horário e evidência de teste sem incluir segredos ou conteúdo de backup.",
  }));
  return {
    scenario,
    steps,
    externalActions: [] as string[],
    status: "planning" as const,
    disclaimer: "Exercício educativo de continuidade; não isola sistemas, não restaura backups, não envia comunicações nem altera configurações.",
  };
}
