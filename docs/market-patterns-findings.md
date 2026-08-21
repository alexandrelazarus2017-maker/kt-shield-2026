# Padrões comparativos de assinaturas e promoções

## Fontes consultadas

A documentação oficial do Mercado Pago informa que os Planos de assinatura definem nome, preço e frequência de cobrança e que as cobranças seguintes ocorrem automaticamente após o primeiro pagamento. A própria tela de criação permite frequência, duração, teste gratuito, data de cobrança, cobrança proporcional, código de referência e redirecionamento, mas não apresenta, nessa modalidade sem programação, um preço monetário inicial separado da recorrência. [1] [2]

A documentação de Assinaturas com programação do Mercado Pago separa assinaturas com plano associado, assinaturas sem plano associado e fluxos de pagamento autorizado ou pendente. Também indica uma sequência de criar a assinatura via API, testar a integração e somente depois subir para produção. [1]

A documentação do Stripe descreve um ciclo de vida explícito para assinaturas: pagamento inicial, fatura, estados de pagamento, ativação, inadimplência, atualização e cancelamento. Também documenta que uma cobrança ou desconto único na primeira fatura pode ser inserido antes da criação da assinatura via item de fatura, o que representa um padrão de integração programada, não uma propriedade automática de qualquer plano recorrente fixo. [3] [4]

## Comparação com a KingsTech

| Padrão observado | Aplicação segura ao KT-Shield |
|---|---|
| Plano sem programação tem preço recorrente fixo | Não criar plano fixo de R$ 50,00, pois ele poderia continuar cobrando R$ 50,00. |
| Promoção de primeiro ciclo exige controle por cliente ou por fatura | Manter elegibilidade por pagamento aprovado, chave idempotente e contador de 100 vagas. |
| Assinaturas possuem estados e eventos | Liberar acesso somente após aprovação confiável; tratar pendente, recusado, cancelado e estornado separadamente. |
| Teste e produção são etapas distintas | Continuar usando simulador/testes read-only antes de qualquer ativação. |
| Desconto inicial deve ser transparente | Informar primeiro ciclo e recorrência normal antes do aceite; a redação final depende de revisão jurídica. |

## Conclusão operacional

O padrão mais seguro para a promoção KingsTech é um fluxo programado: validar elegibilidade, criar ou iniciar a cobrança inicial de R$ 50,00 somente para uma das 100 vagas, confirmar o pagamento aprovado de forma idempotente e então estabelecer a recorrência normal do plano. Se o provedor não oferecer esse fluxo no produto sem programação, o checkout deve permanecer bloqueado em vez de usar um plano fixo incorreto.

A reserva interna para investimentos é diferente de uma taxa do cliente. Ela pode ser organizada somente depois que a receita for recebida, sem alterar preço, repasse ou checkout, sob autorização manual do proprietário. Se houver qualquer retenção ou alteração que afete o contratante, deixa de ser apenas governança interna e exige transparência e revisão jurídica.

## Referências

[1]: https://www.mercadopago.com.br/developers/pt/docs/subscriptions/overview — Mercado Pago, “Assinaturas: visão geral”.

[2]: https://www.mercadopago.com.br/developers/pt/docs/subscription-plans/create-subscription-plan — Mercado Pago, “Criar plano de assinatura”.

[3]: https://docs.stripe.com/billing/subscriptions/overview — Stripe, “How subscriptions work”.

[4]: https://support.stripe.com/questions/add-a-one-time-fee-or-discount-with-a-new-subscription-plan — Stripe, “Add a one-time fee or discount with a new subscription plan”.
