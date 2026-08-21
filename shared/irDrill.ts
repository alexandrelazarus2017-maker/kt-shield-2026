export type IrScenario = "phishing" | "ransomware" | "service-outage";

export type IrDrillStep = {
  order: number;
  phase: "before" | "during" | "after";
  prompt: string;
  evidence: string;
  ownerRole: string;
};

const SCENARIOS: Record<IrScenario, { title: string; steps: IrDrillStep[] }> = {
  phishing: {
    title: "Mensagem suspeita com possível roubo de credenciais",
    steps: [
      { order: 1, phase: "before", prompt: "Quem recebe o alerta e qual canal conhecido será usado para confirmar a mensagem?", evidence: "Canal oficial e responsável registrados", ownerRole: "gestor" },
      { order: 2, phase: "during", prompt: "Como preservar a mensagem sem clicar no link ou abrir o anexo?", evidence: "Captura ou arquivo preservado sem dados desnecessários", ownerRole: "atendimento" },
      { order: 3, phase: "during", prompt: "Qual conta ou serviço pode precisar de revisão de sessão e MFA?", evidence: "Lista interna de serviços afetados", ownerRole: "TI" },
      { order: 4, phase: "after", prompt: "Que aprendizado será incorporado ao treinamento da equipe?", evidence: "Ação de treinamento registrada", ownerRole: "gestor" },
    ],
  },
  ransomware: {
    title: "Indisponibilidade de arquivos com suspeita de ransomware",
    steps: [
      { order: 1, phase: "before", prompt: "Qual é o sistema essencial e qual é o procedimento de continuidade?", evidence: "Prioridade e procedimento alternativo registrados", ownerRole: "gestor" },
      { order: 2, phase: "during", prompt: "Como isolar o equipamento sem apagar evidências?", evidence: "Ação de contenção e responsável registrados", ownerRole: "TI" },
      { order: 3, phase: "during", prompt: "Qual backup será testado e quem decide a restauração?", evidence: "Ponto de restauração e decisão documentados", ownerRole: "TI" },
      { order: 4, phase: "after", prompt: "Quais mudanças reduzem a recorrência do incidente?", evidence: "Plano de melhoria aprovado internamente", ownerRole: "gestor" },
    ],
  },
  "service-outage": {
    title: "Indisponibilidade de serviço crítico",
    steps: [
      { order: 1, phase: "before", prompt: "Quais funções essenciais continuam sem o serviço?", evidence: "Funções críticas e alternativa manual", ownerRole: "gestor" },
      { order: 2, phase: "during", prompt: "Como comunicar o incidente sem especular causa ou culpa?", evidence: "Mensagem factual para stakeholders", ownerRole: "comunicação" },
      { order: 3, phase: "during", prompt: "Que evidências técnicas devem ser preservadas?", evidence: "Linha do tempo e registros preservados", ownerRole: "TI" },
      { order: 4, phase: "after", prompt: "Como validar a recuperação antes de retomar a operação?", evidence: "Critérios de retorno documentados", ownerRole: "TI" },
    ],
  },
};

export function buildIrDrill(scenario: IrScenario) {
  const selected = SCENARIOS[scenario];
  return {
    scenario,
    title: selected.title,
    steps: selected.steps,
    disclaimer: "Exercício educativo; não é perícia, diagnóstico de incidente, garantia de recuperação ou orientação jurídica.",
    externalActions: [] as string[],
  };
}

export function listIrScenarios() {
  return Object.entries(SCENARIOS).map(([id, value]) => ({ id: id as IrScenario, title: value.title }));
}
