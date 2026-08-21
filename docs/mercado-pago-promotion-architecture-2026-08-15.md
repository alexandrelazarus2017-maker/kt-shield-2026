# Arquitetura de promoção automatizada — Mercado Pago / KT-Shield 2026

> **Estado:** desenho técnico para implementação e teste reversível. Este documento não autoriza criação de assinatura produtiva, cobrança pública, alteração de preço de cliente ou abertura de gates.

## 1. Opções consideradas

| Opção | Como funciona | Vantagem | Limite decisivo |
|---|---|---|---|
| Links fixos de planos já existentes | Cada plano utiliza uma URL pública com valor recorrente definido. | Implementação rápida. | Não representa com segurança o primeiro ciclo de R$ 50,00 nem o desconto único posterior. |
| Pagamento inicial avulso + assinatura posterior | Primeiro pagamento é processado separadamente; após aprovação, cria-se uma assinatura normal. | Permite preços distintos em cada etapa. | A criação da recorrência posterior pode falhar ou ficar sem autorização de pagamento; aumenta reconciliação e risco operacional. |
| **Assinatura programada sem plano associado** | A aplicação cria uma pré-aprovação com a primeira cobrança e, após confirmação oficial, atualiza o valor recorrente da mesma assinatura. | Mantém uma referência única, checkout hospedado pelo provedor, recorrência e trilha de eventos. | Exige integração programada, reserva idempotente da promoção e teste reversível de ponta a ponta. |

**Rota selecionada para implementação:** assinatura programada sem plano associado, porque é a única das três que combina primeiro ciclo individualizado e atualização posterior dentro da própria assinatura, segundo os recursos documentados do provedor. A decisão comercial ainda depende do teste oficial e da aprovação jurídica.

## 2. Base oficial verificada

O Mercado Pago documenta a criação de assinaturas sem plano associado por `POST /preapproval`, com `external_reference`, frequência mensal, valor, moeda e status `pending` para que o comprador conclua o pagamento pelo link gerado. [1] A documentação também indica que o valor de uma assinatura existente pode ser atualizado por `PUT /preapproval/{id}`, usando `auto_recurring.transaction_amount` e `currency_id`. [2] A solução de assinaturas prevê criação via API, teste de integração e somente depois produção. [3]

Na modalidade com pagamento autorizado, a documentação informa que a primeira parcela é cobrada aproximadamente uma hora após a criação da assinatura; por isso, esse modo não deve ser ativado sem teste de cronologia e sem confirmação de que a atualização do valor ocorrerá antes do ciclo seguinte. [4] Os links de planos sem programação oferecem período de teste gratuito, mas não documentam um preço promocional único diferente da mensalidade recorrente, reforçando a necessidade da integração programada. [5]

## 3. Fluxo selecionado

| Fase | Ação server-side | Regra de segurança |
|---|---|---|
| 1. Intenção | Usuário autenticado seleciona plano e aceita a versão contratual; gera-se `externalReference` opaca e com expiração. | Nenhum valor vem do navegador. |
| 2. Reserva promocional | O servidor retém uma das 100 vagas por prazo curto, ou define o desconto pós-limite. | A reserva deve ser atômica, expirar e ser devolvida se o checkout não for concluído. |
| 3. Pré-aprovação | O servidor cria `POST /preapproval` com primeiro ciclo calculado, referência externa e `status: pending`; devolve apenas o `init_point` do provedor. | Access Token nunca vai ao cliente; não há URL manual nem preço manipulável. |
| 4. Pagamento confirmado | Webhook autenticado consulta a fatura/pagamento oficial e correlaciona a referência à intenção e à reserva. | HMAC, anti-replay, recibo deduplicado e consulta oficial são obrigatórios. |
| 5. Troca para recorrência | Após a primeira aprovação, o servidor atualiza a mesma pré-aprovação para a mensalidade normal do plano por `PUT /preapproval/{id}`. | Atualização idempotente e auditável; falha mantém acesso bloqueado até revisão. |
| 6. Estados posteriores | Cancelamento, recusa e estorno atualizam a adesão sem reativar o usuário automaticamente. | Transições permitidas, repetição de evento e estorno devem ser testados. |

## 4. Regras de preço calculadas exclusivamente no servidor

| Elegibilidade no momento da reserva | Standard | Professional | Advantage | Recorrência após o primeiro ciclo |
|---|---:|---:|---:|---:|
| Uma das 100 vagas reservadas | R$ 50,00 | R$ 50,00 | R$ 50,00 | R$ 149,99 / R$ 199,99 / R$ 249,99 |
| Vagas promocionais esgotadas | R$ 100,00 | R$ 150,00 | R$ 200,00 | R$ 149,99 / R$ 199,99 / R$ 249,99 |

Para manter o critério de “100 primeiras aprovações” sem ultrapassar o limite, a aplicação precisa usar uma **reserva temporária** antes de gerar a pré-aprovação. A reserva se torna confirmação apenas após o evento oficial aprovado; se o checkout expirar ou não completar, ela é liberada. Essa política deve constar do texto final da promoção e ser revisada juridicamente.

## 5. Critérios para ativar o checkout público

1. Criar o fluxo em ambiente de teste com comprador de teste e credenciais adequadas.
2. Comprovar que o primeiro ciclo cobra o valor calculado e que o `external_reference` chega ao evento consultado.
3. Comprovar que o valor recorrente é alterado para a mensalidade normal antes do próximo ciclo.
4. Reenviar o mesmo evento e comprovar ausência de segunda ativação, segunda reserva ou segunda mudança de preço.
5. Validar cancelamento, recusa e estorno, com suspensão correta de acesso.
6. Obter a revisão jurídica da promoção, do contrato, do arrependimento, da fidelidade e da privacidade.
7. Registrar evidências do teste antes de abrir os gates produtivos.

## Referências

[1] [Mercado Pago — Subscriptions with pending payment](https://www.mercadopago.com.br/developers/en/docs/subscriptions/integration-configuration/subscription-no-associated-plan/pending-payments)

[2] [Mercado Pago — Subscription management](https://www.mercadopago.com.br/developers/en/docs/subscriptions/subscription-management)

[3] [Mercado Pago — Subscriptions overview](https://www.mercadopago.com.ar/developers/en/docs/subscriptions/overview)

[4] [Mercado Pago — Subscriptions with authorized payment](https://www.mercadopago.com.br/developers/en/docs/subscriptions/integration-configuration/subscription-no-associated-plan/authorized-payments)

[5] [Mercado Pago — Create subscription plan](https://www.mercadopago.com.br/developers/en/docs/subscription-plans/create-subscription-plan)
