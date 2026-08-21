# Canais oficiais para suporte Mercado Pago — KT-Shield 2026

## Recomendação principal

O caminho mais rápido e tecnicamente adequado é o **Centro de Suporte para Desenvolvedores**, acessado com a conta autenticada que administra a aplicação `4865782073085370`: [mercadopago.com.br/developers/pt/support/center](https://www.mercadopago.com.br/developers/pt/support/center). A própria documentação do Mercado Pago apresenta essa área como o canal para dúvidas específicas e assistência personalizada sobre integrações, conta, status da API e erros no site ou na integração [1].

A solicitação deve ser aberta na categoria de **Integração**, preferencialmente em **Assinaturas** ou **Pagamentos recusados nos testes**, e deve mencionar o código `PA_UNAUTHORIZED_RESULT_FROM_POLICIES`, HTTP 403, aplicação `4865782073085370`, endpoint `POST /preapproval`, `X-scope: stage` e a confirmação de que nenhuma assinatura ou cobrança foi criada. O texto pronto, sem credenciais, está em `docs/solicitacao-suporte-mercado-pago-preapproval.md`.

## Canais e prioridade

| Prioridade | Canal oficial | Uso recomendado | Limitação |
|---:|---|---|---|
| 1 | [Centro de Suporte para Desenvolvedores](https://www.mercadopago.com.br/developers/pt/support/center) | Abrir chamado autenticado sobre a aplicação e anexar horários/IDs de requisição pelo campo seguro. | Exige login e eventual validação de identidade; a submissão deve ser feita pelo proprietário na conta correta. |
| 2 | [FAQ de pagamentos recusados em testes](https://www.mercadopago.com.br/developers/pt/support/38230=/mp_wcs/faq&to=payments_rejected_in_testing_phase_or_production) | Consultar o procedimento específico antes de abrir ou complementar o chamado. | É material de autoatendimento; não substitui o desbloqueio de uma política da conta. |
| 3 | [Área de Assinaturas do suporte](https://www.mercadopago.com.br/developers/pt/support/35880=/mp_wcs/our_solution&to=suscripciones) | Vincular o caso ao produto de assinaturas e ao modelo de pagamento pendente. | Pode direcionar para artigos antes de disponibilizar contato. |
| 4 | [Status da API](https://mercadopago.statuspage.io/) | Verificar se há incidente geral antes de interpretar a espera como problema individual. | Não abre chamado e não remove bloqueio de política. |
| 5 | [Discord oficial de desenvolvedores](https://discord.com/invite/yth5bMKhdn) | Pedir orientação pública sobre qual categoria/canal usar, sem divulgar tokens, e-mails de teste ou dados da aplicação além do necessário. | Comunidade não substitui suporte autenticado nem pode desbloquear a conta. |
| 6 | [Programa de Parcerias](https://www.mercadopago.com.br/partners/pt) | Caminho futuro para eventual atendimento prioritário, caso a KingsTech se qualifique. | Não é atalho imediato para o bloqueio atual. |

## Por que o atendimento pode estar “na fila”

A fila não é um estado retornado pela API de pré-aprovação. O que foi observado no projeto é uma **recusa síncrona do provedor**, HTTP 403, antes da criação de recurso. A documentação do Mercado Pago associa a mensagem “At least one policy returned an UNAUTHORIZED result” ao código `PA_UNAUTHORIZED_RESULT_FROM_POLICIES` e orienta contatar o suporte para desbloqueio [2]. Portanto, a espera atual deve ser tratada como espera por atendimento/autorização externa, não como processamento interno pendente da KingsTech.

## Informações seguras para enviar

Enviar apenas o ID da aplicação, endpoint, país, ambiente de teste, horário aproximado, status HTTP, mensagem e eventuais `x-request-id`. Não enviar Access Token, Public Key privada, Webhook Secret, senha, dados de cartão ou captura contendo credenciais. O suporte deve confirmar se a aplicação está autorizada a criar `status: "pending"` em `POST /preapproval` e qual combinação oficial de conta de teste, e-mail do comprador e cabeçalho deve ser usada no Brasil.

## Referências

[1] [Mercado Pago — Nova seção de Suporte Técnico](https://www.mercadopago.com.br/developers/pt/news/2025/03/03/New-Technical-Support-Section-of-Mercado-Pago)

[2] [Mercado Pago — Possíveis erros de API](https://www.mercadopago.com.ar/developers/en/docs/checkout-api-orders/payment-management/integration-errors)

[3] [Mercado Pago — Assinaturas com pagamento pendente](https://www.mercadopago.com.br/developers/en/docs/subscriptions/integration-configuration/subscription-no-associated-plan/pending-payments)
