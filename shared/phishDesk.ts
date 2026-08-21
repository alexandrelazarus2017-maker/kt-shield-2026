export type PhishSignal = "urgency" | "credential-request" | "payment-request" | "suspicious-link" | "impersonation";

const PATTERNS: Array<{ signal: PhishSignal; pattern: RegExp; explanation: string }> = [
  { signal: "urgency", pattern: /urgente|imediatamente|última chance|prazo hoje|suspend/i, explanation: "Linguagem de urgência pode pressionar uma decisão sem revisão." },
  { signal: "credential-request", pattern: /senha|password|código de verificação|token|login|acesso/i, explanation: "A mensagem menciona credenciais ou acesso; confirme pelo canal oficial." },
  { signal: "payment-request", pattern: /pix|boleto|transferência|pagamento|chave pix|depósito/i, explanation: "A mensagem menciona pagamento; valide beneficiário e canal antes de agir." },
  { signal: "suspicious-link", pattern: /https?:\/\/|www\.|clique aqui|link/i, explanation: "Existe referência a link; não o abra pela mensagem e valide o domínio separadamente." },
  { signal: "impersonation", pattern: /sou eu|conta oficial|suporte|banco|mercado pago|receita federal|whatsapp/i, explanation: "A mensagem pode invocar uma identidade ou serviço conhecido; confirme o remetente." },
];

export function triagePhishText(input: string) {
  const text = input.trim().slice(0, 4000);
  const signals = PATTERNS.filter(({ pattern }) => pattern.test(text)).map(({ signal, explanation }) => ({ signal, explanation }));
  return {
    signals,
    severity: signals.length >= 3 ? "review-now" as const : signals.length > 0 ? "review" as const : "no-signal" as const,
    recommendation: signals.length > 0 ? "Pause e confirme pelo canal oficial; não clique, não envie credenciais e não realize pagamento com base apenas nesta mensagem." : "Nenhum sinal textual desta lista foi encontrado; isso não prova que a mensagem é segura.",
    disclaimer: "Triagem educativa de texto; não é confirmação de fraude, perícia, bloqueio de conta ou decisão sobre uma pessoa.",
    externalActions: [] as string[],
  };
}
