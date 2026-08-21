# Checklist de validação do simulador Mercado Pago

Este checklist deve ser executado no painel oficial do Mercado Pago antes de liberar qualquer processamento produtivo. O objetivo é confirmar o formato dos eventos, a assinatura HMAC e os identificadores enviados ao endpoint do KT-Shield, sem criar cobrança real.

## Preparação

A aplicação deve estar em **modo de teste** no simulador, com a URL de teste configurada separadamente da URL produtiva. O endpoint produtivo do projeto é `https://kingstech-cfufadje.manus.space/api/mercado-pago/webhook`, mas o simulador deve ser usado conforme o ambiente indicado pelo painel; não se deve misturar credenciais de teste com credenciais de produção.

## Eventos a simular

| Evento no painel | Tópico esperado | Resultado esperado no KT-Shield |
|---|---|---|
| Planos e assinaturas — pagamento recorrente | `subscription_authorized_payment` | Registrar o formato como evento candidato; não ativar sem confirmação do recurso associado. |
| Planos e assinaturas — assinatura | `subscription_preapproval` | Classificar atualização da assinatura; cancelamento deve suspender, nunca aprovar. |
| Planos e assinaturas — plano | `subscription_preapproval_plan` | Classificar atualização do plano; evento desconhecido permanece não acionável. |
| Pagamento recusado | tópico/status conforme payload do simulador | Mapear para `rejected` somente após confirmar o campo oficial de status. |
| Estorno/reembolso | tópico/status conforme payload do simulador | Mapear para `refunded` somente após confirmar o campo oficial de status. |

## Conferências obrigatórias

Para cada simulação, registrar apenas metadados não sensíveis: tópico, ação, presença de `data.id`, presença de `x-request-id`, presença de `x-signature`, código HTTP recebido e resposta read-only. Não copiar Access Token, Client Secret ou assinatura secreta para documentos, capturas ou mensagens.

A assinatura deve ser validada com o segredo configurado no campo protegido `MERCADO_PAGO_WEBHOOK_SECRET`. Assinaturas inválidas e assinaturas fora da janela anti-replay devem retornar `401`. Eventos autenticados, enquanto o processamento estiver bloqueado, devem retornar resposta `200` somente leitura, sem ativar cliente, plano ou cobrança.

## Critério de liberação

A validação não está concluída apenas porque o simulador enviou um POST. A liberação produtiva exige confirmação dos payloads reais, mapeamento de cada estado, idempotência, teste reversível e revisão das regras comerciais e jurídicas. Até lá, a flag de processamento permanece desabilitada.

## Referências oficiais

1. [Mercado Pago — Webhooks](https://www.mercadopago.com.br/developers/pt/docs/checkout-pro/additional-content/notifications/webhooks).
2. [Mercado Pago — Simulador de notificações Webhooks e assinatura secreta](https://www.mercadopago.com.br/developers/pt/news/2024/01/11/Webhooks-Notifications-Simulator-and-Secret-Signature).
3. [Mercado Pago — Assinaturas](https://www.mercadopago.com.br/developers/pt/docs/subscriptions/overview).
