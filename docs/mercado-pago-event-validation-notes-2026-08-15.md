# Mercado Pago — validação de eventos antes da ativação financeira

> **Estado:** preparação técnica. Este documento não autoriza cobrança, ativação de assinatura nem alteração de gates.

## Evidências oficiais consultadas

A documentação de notificações do Mercado Pago associa o tópico `subscription_authorized_payment` a pagamentos recorrentes de Assinaturas e o tópico `subscription_preapproval` ao vínculo da assinatura. O provedor recomenda Webhooks, que possuem assinatura secreta, em vez de IPN. [1]

O guia de Webhooks informa que, após validar a origem e responder à notificação, a plataforma deve consultar o recurso completo no endpoint correspondente. Para `subscription_authorized_payment`, o endpoint indicado é `https://api.mercadopago.com/authorized_payments/{id}`; para `subscription_preapproval`, é necessário consultar a assinatura. A documentação também informa que a confirmação de recebimento deve ocorrer em até 22 segundos, com tentativas posteriores em caso de ausência de resposta. [2]

O glossário de Assinaturas distingue plano, pré-aprovação e pagamento autorizado. O pagamento autorizado é a parcela gerada e cobrada segundo a recorrência definida, o que reforça que uma notificação isolada não deve ativar uma conta sem consulta do recurso e vinculação prévia ao registro de adesão. [3]

| Controle | Estado no KT-Shield | Condição para liberar |
|---|---|---|
| Assinatura HMAC e janela anti-replay | Implementados | Manter em produção |
| Recibo deduplicado de evento | Implementado sob gate global | Validar gravação com evento oficial reversível |
| Consulta do recurso Mercado Pago | Pendente | Confirmar endpoint, escopo e resposta real da conta |
| Vínculo de evento a adesão/tenant | Pendente | Criar a intenção de adesão antes do checkout e propagar referência verificável |
| Transição `pending → approved` | Preparada no banco, não acionada pelo webhook | Validar pagamento autorizado aprovado, cancelado e estornado com dados de teste |
| Liberação de checkout | Bloqueada | Exigir todos os controles acima, revisão jurídica e estratégia promocional validada |

## Sequência segura de validação

1. Criar ou usar credenciais de teste de usuário produtivo, conforme a documentação do provedor.
2. Criar uma adesão de teste com referência correlacionável à intenção previamente persistida pelo KT-Shield.
3. Receber `subscription_authorized_payment`, validar assinatura e responder rapidamente.
4. Consultar o recurso completo no endpoint oficial e comparar identificador, estado, moeda, plano e referência esperada.
5. Gravar recibo deduplicado; repetir a entrega para confirmar que não há dupla transição.
6. Validar cancelamento e estorno antes de liberar qualquer ativação comercial pública.

## Correlação obrigatória da adesão

A documentação de Assinaturas com plano associado demonstra a criação de uma assinatura via `POST /preapproval` com o `preapproval_plan_id` e uma `external_reference` definida pela plataforma. Esse campo deve conter uma referência opaca, gerada pelo KT-Shield antes do redirecionamento, para que o recurso consultado no Mercado Pago possa ser associado ao tenant, plano e aceite contratual corretos. A URL pública do plano, por si só, não entrega essa correlação à aplicação. [4]

Por esse motivo, a próxima implementação deve criar uma intenção de adesão autenticada, com referência externa única, antes de criar a assinatura no endpoint oficial. Somente depois da consulta do recurso e da correspondência exata da referência será permitida uma transição de estado.

## Implementação de correlação preparada

Foi preparada uma consulta somente de leitura de `GET /authorized_payments/{id}` para eventos de `subscription_authorized_payment` e de `GET /v1/payments/{id}` para o tópico `payment`. A resposta só é aceita se o identificador retornado corresponder ao ID notificado e incluir uma `external_reference` existente em uma intenção interna. A documentação do Mercado Pago descreve tanto a leitura de pagamentos pelo identificador quanto a busca por referência externa; ambas são destinadas à conciliação, não à criação de cobranças. [2] [5]

O processamento permanece subordinado a todos os gates de lançamento. Quando eles estiverem fechados, o webhook retorna em modo somente leitura e não consulta o recurso externo. Quando forem abertos após revisão jurídica e teste reversível, a primeira aprovação confirmada cria uma reserva imutável por `externalPaymentId`; o identificador autoincremental da reserva determina de forma idempotente se a vaga está entre as 100 promocionais. A reserva só é criada após a confirmação oficial do recurso, nunca na intenção ou no clique do usuário.

| Etapa | Condição | Efeito atual |
|---|---|---|
| Intenção | Sessão autenticada, plano e aceite | Registra referência opaca e expiração; não cria checkout ou cobrança. |
| Evento recebido | Assinatura HMAC válida e gates fechados | Registra metadado deduplicado quando aplicável e permanece somente leitura. |
| Recurso confirmado | Evento de pagamento, ID retornado e referência correspondente | Prepara a transição idempotente e a vaga promocional. |
| Produção efetiva | Gates completos, revisão jurídica e teste oficial reversível | Continua pendente de evidência oficial de payloads e fluxo ponta a ponta. |

## Referências

[1] [Mercado Pago — Notifications](https://www.mercadopago.com.br/developers/en/docs/your-integrations/notifications)

[2] [Mercado Pago — Webhooks](https://www.mercadopago.com.br/developers/en/docs/your-integrations/notifications/webhooks)

[3] [Mercado Pago — Subscriptions glossary](https://www.mercadopago.com.co/developers/en/docs/subscriptions/resources/glossary)

[4] [Mercado Pago — Assinaturas com plano associado](https://www.mercadopago.com.br/developers/pt/docs/subscriptions/integration-configuration/subscription-associated-plan)

[5] [Mercado Pago — Received payments management](https://www.mercadopago.com.ar/developers/en/docs/subscriptions/additional-content/payment-management)
