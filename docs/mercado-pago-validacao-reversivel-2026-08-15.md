# Validação reversível Mercado Pago — 15/08/2026

## Escopo executado

Foi validada a credencial `MERCADO_PAGO_TEST_ACCESS_TOKEN` em uma consulta leve de perfil, sem criar cobrança, assinatura ou checkout público. A autenticação da credencial de testes foi aceita pelo provedor.

Foram criadas e confirmadas no painel oficial duas contas fictícias brasileiras para a aplicação KT-Shield 2026: uma de comprador e outra de vendedor. Nenhuma conta real, e-mail pessoal, cartão real ou saldo real foi usado.

## Resultado da criação reversível

| Tentativa | Resultado | Efeito financeiro |
|---|---|---|
| Pré-aprovação pendente sem `payer_email` | HTTP 400 — `payer_email is required` | Nenhum registro criado. |
| Pré-aprovação com e-mail técnico derivado do comprador | HTTP 500 interno | Nenhum registro criado. |
| Pré-aprovação com `X-scope: stage` e o mesmo e-mail técnico | HTTP 403 — `UNAUTHORIZED` | Nenhum registro criado. |
| Pré-aprovação com `test_payer@testuser.com` indicado na documentação e `X-scope: stage` | HTTP 403 — `UNAUTHORIZED` | Nenhum registro criado. |

O cliente de integração passou a incluir `X-scope: stage` somente quando utilizado com token `TEST-`, conforme exemplo oficial para assinaturas autorizadas. A cobertura unitária confirma que esse cabeçalho não é enviado com credencial não-testes.

## Estado atual

> O checkout público permanece bloqueado. A credencial de testes é válida para autenticação, mas a aplicação de testes não está autorizada a criar pré-aprovações pendentes por esse endpoint.

O teste com `test_payer@testuser.com` elimina o formato inferido de e-mail como causa suficiente para a recusa. A documentação do Mercado Pago demonstra esse valor, junto de `X-scope: stage`, no fluxo **com pagamento autorizado**; porém, esse fluxo também requer `card_token_id` e pode realizar uma verificação temporária do cartão [3]. O KT-Shield está validando o fluxo distinto de **pagamento pendente**, necessário para encaminhar o comprador ao checkout hospedado. Assim, não se deve adaptar o teste para o fluxo autorizado nem criar token de cartão apenas para contornar a recusa.

A documentação atual do fluxo pendente confirma que `POST /preapproval` com `status: "pending"` é o modelo correto para compartilhar um link de pagamento com o comprador [4]. Já a referência oficial de erros associa a mensagem “At least one policy returned an UNAUTHORIZED result” ao código `PA_UNAUTHORIZED_RESULT_FROM_POLICIES` e orienta contatar o suporte para desbloqueio da conta/chaves [5]. Como a resposta observada contém essa mesma mensagem, o bloqueio deve ser tratado como autorização/política do provedor até confirmação oficial — não como falha do site.

O próximo passo externo é abrir uma solicitação técnica ao suporte do Mercado Pago, informando somente o ID da aplicação e os horários das respostas HTTP, e perguntar se a aplicação de testes está autorizada a usar `POST /preapproval` em modo pendente, qual combinação de credenciais/escopo é exigida no Brasil e se existe habilitação de produto pendente. Não é adequado repetir chamadas recusadas, inferir e-mails ou abrir checkout público enquanto essa resposta não for confirmada.

## Referências oficiais

[1] [Mercado Pago — Credenciais](https://www.mercadopago.com.br/developers/pt/docs/your-integrations/credentials)

[2] [Mercado Pago — Contas de teste](https://www.mercadopago.com.ar/developers/en/docs/your-integrations/test/accounts)

[3] [Mercado Pago — Assinaturas com pagamento autorizado](https://www.mercadopago.com.br/developers/en/docs/subscriptions/integration-configuration/subscription-no-associated-plan/authorized-payments)

[4] [Mercado Pago — Assinaturas com pagamento pendente](https://www.mercadopago.com.br/developers/en/docs/subscriptions/integration-configuration/subscription-no-associated-plan/pending-payments)

[5] [Mercado Pago — Possíveis erros](https://www.mercadopago.com.ar/developers/en/docs/checkout-api-orders/payment-management/integration-errors)

## Registro adicional — pagamento manual sandbox

Em 15/08/2026, foi criado manualmente um Link de pagamento sandbox de **R$ 1,00** na conta vendedora fictícia `KTShield Teste`. A URL foi aberta na conta compradora fictícia e uma tentativa com cartão de teste retornou a página de recusa do Mercado Pago com a mensagem “Seu cartão recusou o pagamento” e a operação `174018367012`.

Esse resultado pertence ao fluxo de **Link de pagamento comum** e não comprova nem contradiz, isoladamente, a autorização do endpoint de assinaturas `POST /preapproval`. Não houve cobrança produtiva, transferência, alteração de credenciais ou abertura de checkout do KT-Shield. O teste deve ser tratado como uma única evidência sandbox; novas tentativas não devem ser repetidas sem verificar o motivo específico no painel e sem manter o ambiente isolado.

## Registro adicional — pagamento sandbox aprovado

Na mesma sessão de teste, após a tentativa recusada, foi aprovado um pagamento manual de **R$ 1,00** no Link de pagamento sandbox. A página oficial exibiu “Seu pagamento já foi aprovado”, com a operação `174018409204` e cartão de teste Mastercard final `3311`. O resultado confirma que a conta compradora, a conta vendedora, o cartão fictício e o Link de pagamento comum conseguem concluir uma transação sandbox.

Esse resultado **não libera** o checkout público do KT-Shield e não valida a criação de assinatura recorrente. O gate de `POST /preapproval` permanece fechado até a autorização específica do provedor e o teste reversível de assinatura. A confirmação complementar no menu **Atividade** da conta vendedora deve registrar o mesmo ID antes de considerar o teste comum encerrado.

A confirmação complementar foi realizada em **Atividade** na conta vendedora fictícia: a transação `174018409204` aparece como **Aprovado**, com venda de R$ 1,00 e cartão Mastercard de teste final `3311`. O recebimento sandbox comum está confirmado visualmente; o teste não altera o bloqueio da assinatura recorrente.

## Registro adicional — pré-aprovação com comprador sandbox confirmado

Após a confirmação do comprador fictício e a validação leve do e-mail sandbox com o token de testes, foi executada **uma única** tentativa reversível de `POST /preapproval` pendente. A solicitação retornou **HTTP 503** antes de criar recurso. Não houve `init_point`, pré-aprovação, cobrança, checkout público ou cancelamento a executar.

O resultado substitui a hipótese de e-mail não confirmado como causa suficiente, mas não autoriza uma nova repetição imediata. O bloqueio de assinatura permanece dependente de estabilidade/autorização do Mercado Pago e da resposta pelo canal técnico já preparado.

## Diagnóstico oficial do HTTP 503

A página oficial de status do Mercado Pago indicava **Assinaturas operacionais** no momento da consulta, sem incidente público do Brasil relacionado ao serviço. A referência de `POST /preapproval` confirma que o fluxo pendente continua correto e lista `Authorization` como cabeçalho obrigatório; não apresenta requisito oficial de `X-Idempotency-Key` para essa criação. Portanto, não foi identificado campo, cabeçalho ou troca de fluxo legítima que pudesse ser adicionada para “destravar” o endpoint por código.

Como melhoria de diagnóstico, o cliente de Assinaturas passou a preservar o `x-request-id` retornado pelo provedor em respostas de erro, sem registrar token ou segredo. Em uma nova execução reversível expressamente autorizada, esse identificador poderá ser incluído no chamado ao suporte. Até que o Mercado Pago explique o HTTP 503 e a política anterior de autorização, repetir solicitações não é uma correção técnica verificável e permanece bloqueado.

## Resultado conclusivo da nova tentativa autorizada

A nova tentativa reversível, realizada após a captura de `x-request-id`, retornou **HTTP 403** com código `PA_UNAUTHORIZED_RESULT_FROM_POLICIES` e mensagem “At least one policy returned UNAUTHORIZED.” O identificador de correlação retornado pelo provedor foi `3e310b7176b4c142ce2c22a46c7e9756`.

A página oficial de erros associa esse código ao bloqueio da conta e à revogação de chaves por uma política do provedor, com orientação para contatar o suporte. Não foi criada pré-aprovação, URL hospedada, cobrança ou cancelamento. A evidência confirma que o bloqueio não é de cartão, comprador fictício, checkout comum ou indisponibilidade geral de Assinaturas.


## Atualização após resposta do suporte — 16 de agosto de 2026

O ticket `WCS-45999` confirmou que Assinaturas em teste devem usar o `APP_USR` disponível nas credenciais de teste da aplicação, vinculado ao vendedor sandbox, sem credenciais `TEST-` e sem `X-scope: stage`. O cliente de Assinaturas foi ajustado para não adicionar automaticamente esse cabeçalho e os testes locais passaram.

Foi tentada uma única execução live opt-in com as variáveis de teste configuradas e cancelamento automático planejado. A conexão HTTPS expirou antes de qualquer resposta do Mercado Pago (`UND_ERR_CONNECT_TIMEOUT`); não houve `x-request-id`, criação de pré-aprovação, cobrança ou checkout. A validação live permanece pendente por indisponibilidade de transporte nesta sessão e não será repetida automaticamente.


## Nova tentativa autorizada — 16 de agosto de 2026

Após autorização expressa para tentar novamente, foi executado um preflight HTTPS antes da API. O endpoint `https://api.mercadopago.com/` retornou `HTTP 000` por falha de conexão/timeout SSL; a chamada `POST /preapproval` não foi iniciada. Não houve resposta do provedor, `x-request-id`, pré-aprovação, checkout, cobrança ou cancelamento. A tentativa foi interrompida conforme o limite de não repetir chamadas com transporte indisponível.


## Validação sandbox concluída — 16 de agosto de 2026

Após o preflight HTTPS responder `HTTP 404` em 1,69 s, foi executada uma única validação live autorizada com o fluxo de pré-aprovação pendente. O teste criou uma pré-aprovação `pending` e o `afterAll` cancelou automaticamente o recurso, sem cobrança, sem autorização de cartão e sem checkout produtivo. O teste Vitest terminou com `1 passed`; nenhum token foi registrado. Esta evidência confirma a reversibilidade do fluxo sandbox, mas não autoriza cobrança produtiva nem comprova a transição comercial promocional em produção.
