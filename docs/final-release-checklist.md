# KT-Shield 2026 — Checklist final de liberação segura

> **Estado:** pré-lançamento. Este documento é operacional e não substitui revisão jurídica, contábil ou autorização financeira do proprietário.

## Critérios já verificados

| Critério | Estado | Evidência ou limite |
|---|---|---|
| Site institucional | Concluído | Publicado em `kingstech-cfufadje.manus.space`. |
| Webhook | Concluído em modo seguro | Assinatura HMAC obrigatória, anti-replay de 300 segundos e rejeição sem assinatura. |
| Processamento produtivo | Bloqueado | `processingEnabled` permanece falso; nenhum pagamento é criado. |
| Promoção | Modelo preparado | R$ 50,00 no primeiro ciclo somente para os 100 primeiros pagamentos aprovados. |
| Recorrência | Arquitetura preparada | Standard R$ 149,99; Professional R$ 199,99; Advantage R$ 249,99 nos ciclos seguintes. |
| Idempotência | Preparação concluída | Reserva promocional atômica e deduplicação de recibos preparadas; a confirmação depende de eventos oficiais do provedor. |
| Pré-aprovação de testes | Bloqueada pelo provedor | Token de teste válido para leitura, mas `POST /preapproval` pendente devolveu HTTP 403 `UNAUTHORIZED`, sem criar recurso. |
| Qualidade | Concluída | 97 testes aprovados, 4 opt-in omitidos e TypeScript sem erros. |

## Critérios ainda necessários antes do lançamento financeiro

A conta Mercado Pago já possui os três planos mensais recorrentes oficiais. No entanto, seus URLs diretos permanecem deliberadamente bloqueados no site, pois não representam a promoção de R$ 50,00 no primeiro ciclo. A tela de planos sem programação não mostrou preço inicial monetário separado; por isso, um plano fixo de R$ 50,00 não deve ser criado.

O fluxo produtivo só pode ser habilitado depois de validar, com dados de teste isolados ou simulador oficial, criação de pré-aprovação, cancelamento, aprovação, estorno, duplicidade, reprocessamento e transição para a mensalidade normal. A criação de pré-aprovação está atualmente recusada pelo Mercado Pago com HTTP 403, mesmo usando o `payer_email` exibido no exemplo oficial. O diagnóstico e o texto de solicitação ao suporte estão em `docs/mercado-pago-validacao-reversivel-2026-08-15.md` e `docs/solicitacao-suporte-mercado-pago-preapproval.md`. O contador das 100 vagas deve consumir uma vaga apenas após pagamento aprovado e registro idempotente.

O contrato, a Política de Privacidade e a carência mínima de 12 meses continuam como rascunhos operacionais. Um advogado brasileiro deve revisar arrependimento, cancelamento, eventual compensação promocional, inadimplência, suspensão, responsabilidade, tratamento de dados e foro antes de qualquer aceite comercial.

## Regra de autorização financeira

Nenhuma transferência, contratação de serviço pago, upgrade de infraestrutura ou ativação de cobrança pode ocorrer automaticamente. Qualquer gasto exige autorização explícita do proprietário no momento da ação. A existência de credenciais produtivas não constitui autorização para movimentar valores.

## Próxima liberação possível

Quando os critérios externos forem atendidos, a sequência segura será: receber a confirmação de permissão do Mercado Pago; executar testes reversíveis; verificar os eventos do webhook; revisar a tela de aceite; confirmar o limite de 100 vagas; habilitar o processamento somente após autorização final; e monitorar os primeiros eventos com possibilidade de pausa.
