export type TrustSignal = "official-source" | "unknown-source" | "permission-risk" | "credential-request" | "download-pressure" | "link-present";

const signals: Array<{ signal: TrustSignal; pattern: RegExp; explanation: string }> = [
  { signal: "official-source", pattern: /site oficial|loja oficial|app store|google play|gov\.br/i, explanation: "A mensagem menciona uma fonte que pode ser oficial; confirme o domínio e a publicação separadamente." },
  { signal: "unknown-source", pattern: /site desconhecido|arquivo recebido|apk|executável|download fora|link encurtado/i, explanation: "A origem parece incerta ou fora de um canal confiável; não instale nem execute antes de confirmar." },
  { signal: "permission-risk", pattern: /permiss(?:ão|oes)|acesso a contatos|acesso ao microfone|acesso à câmera|administrador/i, explanation: "A mensagem menciona permissões sensíveis; conceda somente o mínimo necessário e verifique a finalidade." },
  { signal: "credential-request", pattern: /senha|token|código|login|chave privada|frase de recuperação/i, explanation: "A mensagem solicita ou menciona credenciais; não as informe em um instalador ou página recebida." },
  { signal: "download-pressure", pattern: /baixe agora|instale imediatamente|urgente|última chance|atualização obrigatória/i, explanation: "Pressão por download pode reduzir a revisão; interrompa e confirme pelo canal oficial." },
  { signal: "link-present", pattern: /https?:\/\/|www\.|clique aqui|acesse o link/i, explanation: "Há referência a link; o módulo não o abre. Valide o domínio manualmente por uma fonte independente." },
];

export function reviewTrustInstallText(input: string) {
  const text = input.trim().slice(0, 4000);
  const found = signals.filter(({ pattern }) => pattern.test(text)).map(({ signal, explanation }) => ({ signal, explanation }));
  return {
    signals: found,
    recommendation: found.length > 0 ? "Não instale, não execute e não informe credenciais com base apenas nesta mensagem; confirme a origem e as permissões por canal oficial." : "Nenhum sinal desta lista foi encontrado; isso não comprova que o software ou a fonte sejam seguros.",
    severity: found.some(({ signal }) => ["credential-request", "permission-risk", "download-pressure"].includes(signal)) ? "review-now" as const : found.length ? "review" as const : "no-signal" as const,
    externalActions: [] as string[],
    disclaimer: "Checklist educativo; não verifica o arquivo, não abre links, não instala software e não certifica autenticidade ou segurança.",
  };
}
