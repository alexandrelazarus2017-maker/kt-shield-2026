# Mercado Pago — achados de documentação oficial

## Fonte principal

A documentação oficial de Assinaturas informa que a solução cria cobranças recorrentes, permite periodicidade personalizável, tentativas automáticas de cobrança e redirecionamento após a aprovação inicial. O fluxo técnico indicado é: criar a assinatura por API, testar a integração e somente depois subir para produção.

Fonte: [Integre Assinaturas e configure cobranças recorrentes](https://www.mercadopago.com.br/developers/pt/docs/subscriptions/overview).

## Implicações para o KT-Shield 2026

A integração atual deve permanecer em modo seguro até que os planos, preços, recorrência, URLs de retorno, eventos de webhook e política comercial sejam confirmados. A existência de credenciais produtivas não autoriza, por si só, a criação de planos, cobrança real ou ativação automática de clientes.

O webhook deve continuar validando a assinatura antes de qualquer processamento. O primeiro ciclo promocional de R$ 50,00 e a mensalidade recorrente normal precisam ser representados no provedor de forma compatível com o contrato revisado; não se deve presumir que uma assinatura recorrente aceite automaticamente a regra comercial sem validar a configuração específica no painel/API.

## Pendências que permanecem reais

Ainda faltam confirmar as URLs oficiais de checkout/retorno, os planos e seus identificadores no Mercado Pago, a configuração exata do primeiro ciclo promocional, os eventos produtivos que serão processados, além de testes de aprovação, cancelamento, estorno e idempotência. A plataforma permanece sem processamento produtivo e sem qualquer transferência automática.

## Referências

1. [Mercado Pago — Assinaturas: visão geral](https://www.mercadopago.com.br/developers/pt/docs/subscriptions/overview).
2. [Mercado Pago — Webhooks e notificações](https://www.mercadopago.com.br/blog/webhooks-notificacoes-pagamento-tempo-real).
3. [Mercado Pago — Testes de meios de pagamento](https://www.mercadopago.com.br/blog/passo-a-passo-testar-meios-pagamento-negocio).

## Eventos oficiais relevantes para Assinaturas

A documentação de Webhooks lista `subscription_authorized_payment` para criação/atualização do pagamento recorrente, `subscription_preapproval` para vinculação/atualização da assinatura e `subscription_preapproval_plan` para vinculação/atualização do plano. A mesma documentação informa que a assinatura secreta deve ser usada para validar a origem da notificação antes do processamento e que o simulador de notificações pode ajudar a mapear cenários.

Para o KT-Shield, esses tópicos devem ser tratados como eventos de entrada read-only até que o payload real seja confirmado no simulador e o mapeamento para `approved`, `rejected`, `refunded` e `cancelled` seja validado. Não se deve ativar uma assinatura apenas por receber um POST genérico.

Fonte: [Webhooks — Mercado Pago Developers](https://www.mercadopago.com.br/developers/pt/docs/checkout-pro/additional-content/notifications/webhooks).
Fonte: [Simulador de notificações Webhooks e assinatura secreta](https://www.mercadopago.com.br/developers/pt/news/2024/01/11/Webhooks-Notifications-Simulator-and-Secret-Signature).
