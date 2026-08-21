# Mercado Pago — análise da tela de planos e documentação oficial

## Conclusão operacional

A documentação oficial do Mercado Pago descreve o plano de assinatura como uma cobrança recorrente com nome, preço e frequência definidos. A configuração avançada permite período de teste gratuito, duração limitada ou ilimitada, data mensal de cobrança, cobrança proporcional na adesão, código de referência e URL de redirecionamento. A documentação consultada não confirma, nesta modalidade sem programação, um campo nativo para cobrar um valor monetário diferente somente no primeiro ciclo e depois mudar automaticamente para outro valor.

Por isso, não se deve criar um único plano a R$ 50,00 esperando que ele passe automaticamente para R$ 149,99/R$ 199,99/R$ 249,99. A promoção deve ser implementada por uma estratégia explicitamente validada: plano promocional separado com controle de elegibilidade e transição posterior, ou fluxo programado/API que crie a cobrança inicial promocional e a recorrência normal. O limite de 100 deve contar somente cadastros efetivados e aprovados, com idempotência; preenchimento de formulário ou visualização não conta.

## Campos observados na documentação

| Configuração | Implicação para o KT-Shield |
|---|---|
| Nome público | Usar Standard, Professional e Advantage; o slug interno Advanced permanece apenas para compatibilidade. |
| Preço fixo | Deve corresponder ao ciclo configurado; não presumir mudança automática de preço. |
| Frequência mensal | Compatível com a cobrança ancorada na data da adesão, sujeita à regra final do provedor. |
| Período de teste gratuito | Não equivale à promoção monetária de R$ 50,00; não usar como substituto sem decisão comercial. |
| Duração | Pode ser limitada por ocorrências, mas isso não substitui a carência contratual jurídica de 12 meses. |
| Código de referência | Útil para separar plano normal e campanha promocional. |
| URL de redirecionamento | Deve apontar para o site oficial somente depois de confirmar o fluxo. |

## Fontes

[1] [Mercado Pago Developers — Create subscription plan](https://www.mercadopago.com.br/developers/en/docs/subscription-plans/create-subscription-plan)

[2] [Mercado Pago — Assinaturas](https://www.mercadopago.com.br/ferramentas-para-vender/assinaturas)

## Estado do projeto

Nenhum plano foi criado ou publicado com valores incorretos. A cobrança produtiva permanece bloqueada até a escolha e validação da arquitetura da promoção, confirmação das URLs e revisão jurídica da carência mínima de 12 meses.

## Registro da sessão atual

O proprietário autorizou a finalização. A tela de criação de plano está aberta, porém ainda sem campos preenchidos. A criação foi deliberadamente pausada antes do envio para evitar um plano fixo de R$ 50,00 sem transição comprovada para o preço recorrente normal. O próximo passo operacional é abrir “Ver mais configurações” e confirmar se há campo de cobrança inicial; se não houver, será necessária arquitetura separada ou integração programada antes da publicação.
