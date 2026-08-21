# Solicitação técnica ao suporte Mercado Pago — KT-Shield 2026

**Situação:** documento pronto para copiar no canal oficial de suporte. **Não foi enviado automaticamente.**

## Assunto

Permissão recusada ao criar assinatura de teste pendente por `POST /preapproval` — HTTP 403 `UNAUTHORIZED`

## Mensagem sugerida

Olá, equipe Mercado Pago.

Estamos validando, em ambiente de testes, o fluxo de **assinatura sem plano associado e com pagamento pendente** para a aplicação **KT-Shield 2026 KingsTech** (ID da aplicação: `4865782073085370`). O objetivo é criar uma pré-aprovação pendente e encaminhar o comprador ao checkout hospedado, sem cobrar, ativar clientes ou publicar o checkout durante a validação.

| Item | Configuração utilizada |
|---|---|
| Endpoint | `POST https://api.mercadopago.com/preapproval` |
| Credencial | Access Token de testes, mantido somente no servidor e não reproduzido nesta solicitação |
| Cabeçalhos | `Authorization: Bearer TEST-…`, `Content-Type: application/json`, `X-scope: stage` |
| Modelo esperado | `status: "pending"`, recorrência mensal e URL de retorno HTTPS |
| Comprovação de token | Consulta somente leitura ao perfil foi aceita pelo provedor |
| Efeito financeiro | Nenhuma assinatura, cobrança, cartão, pagamento, estorno ou checkout público foi criado |

O endpoint retorna **HTTP 403** com a mensagem **“At least one policy returned UNAUTHORIZED.”** quando utilizamos `X-scope: stage`, inclusive com `payer_email: test_payer@testuser.com`, valor apresentado no exemplo oficial de assinaturas em testes. A documentação de erros do Mercado Pago associa essa mensagem a uma recusa de política/autorização e orienta acionar o suporte para desbloqueio [2]. Sem `payer_email`, a resposta é HTTP 400 informando que o campo é obrigatório. Antes da inclusão do escopo de teste, a tentativa com identificador de comprador derivado resultou em HTTP 500. Nenhuma dessas tentativas persistiu uma pré-aprovação.

Poderiam, por favor, confirmar os pontos abaixo?

1. A aplicação de testes acima está habilitada para criar pré-aprovações de **pagamento pendente** por `POST /preapproval` no Brasil?
2. Para esse fluxo pendente, qual combinação oficial de credencial de teste, `payer_email` e cabeçalhos deve ser utilizada?
3. Existe uma habilitação, aprovação de produto ou configuração adicional necessária para Assinaturas na aplicação antes desse endpoint aceitar a criação?
4. Caso o fluxo pendente não seja disponibilizado em ambiente de testes, qual é o procedimento oficial e reversível recomendado para validar criação, cancelamento e recorrência antes do uso produtivo?

Temos registros horários e IDs de requisição disponíveis para fornecer pelo canal seguro, se necessários. Por segurança, não enviaremos Access Token, Webhook Secret, dados financeiros ou dados pessoais em mensagens abertas.

Atenciosamente,

KingsTech — KT-Shield 2026

## Fundamentação da triagem

O Mercado Pago informa que contas de teste reproduzem recursos de uma conta real e exigem separação entre vendedor e comprador de testes [1]. A referência de erros vincula a mensagem observada a uma política de autorização, e a documentação de assinaturas pendentes confirma que `POST /preapproval` com `status: "pending"` é o fluxo adequado para disponibilizar um link ao comprador [2] [3].

## Referências

[1] [Mercado Pago — Contas de teste](https://www.mercadopago.com.br/developers/pt/docs/your-integrations/test/accounts)

[2] [Mercado Pago — Possíveis erros](https://www.mercadopago.com.ar/developers/en/docs/checkout-api-orders/payment-management/integration-errors)

[3] [Mercado Pago — Assinaturas com pagamento pendente](https://www.mercadopago.com.br/developers/en/docs/subscriptions/integration-configuration/subscription-no-associated-plan/pending-payments)

## Evidência complementar de isolamento do problema

Também foi realizado um teste manual, separado do endpoint de assinaturas, usando as mesmas contas fictícias brasileiras. Um Link de pagamento sandbox de R$ 1,00 foi aprovado na conta compradora com cartão de teste e apareceu como **Aprovado** na Atividade da conta vendedora, operação `174018409204`. Isso confirma que as contas de teste, o checkout comum, o cartão sandbox e o recebimento básico estão operacionais. A recusa permanece específica do fluxo `POST /preapproval` pendente, que continua sem criar recurso.

## Atualização de execução autorizada

Com o e-mail exato do comprador sandbox confirmado e validado em teste leve, executamos uma única tentativa reversível de pré-aprovação pendente. O endpoint retornou **HTTP 503** antes de criar recurso; não foi gerado `init_point`, não houve cobrança e não houve cancelamento a executar. Esse resultado, somado ao Link de pagamento comum aprovado, reforça que a falha está isolada no serviço/autorização de `POST /preapproval` pendente.

## Pedido de correlação do HTTP 503

O status público do Mercado Pago indicava Assinaturas operacionais no momento da tentativa. Como o `POST /preapproval` retornou HTTP 503 mesmo com comprador sandbox confirmado, solicitamos também a correlação pelo `x-request-id` da próxima ocorrência autorizada e a confirmação de que não há habilitação adicional, cabeçalho obrigatório ou restrição de conta de testes para esse fluxo pendente no Brasil.

## Evidência conclusiva para análise da política

Em nova execução reversível autorizada, o endpoint retornou `403 PA_UNAUTHORIZED_RESULT_FROM_POLICIES`, com a mensagem “At least one policy returned UNAUTHORIZED.” e `x-request-id: 3e310b7176b4c142ce2c22a46c7e9756`. Solicitamos o desbloqueio ou a indicação objetiva da política/configuração que impede a aplicação de testes de criar pré-aprovação pendente. O Link de pagamento sandbox comum continua aprovado; nenhuma pré-aprovação foi criada nesta chamada.

## Roteiro manual de envio

1. Entre no [Centro de Suporte para Desenvolvedores](https://www.mercadopago.com.br/developers/pt/support/center) com a conta que administra a aplicação.
2. Escolha **Com minha integração** e o assunto relacionado a **Assinaturas** ou **erro de API**.
3. Cole a mensagem sugerida deste documento e acrescente a evidência conclusiva abaixo.
4. Informe o ID da aplicação `4865782073085370` e o `x-request-id` `3e310b7176b4c142ce2c22a46c7e9756`.
5. Anexe, se o canal permitir, apenas as capturas do checkout sandbox aprovado e da recusa de assinatura. Nunca anexe Access Token, Webhook Secret, senha, código de verificação ou número completo de cartão.
6. Peça resposta explícita sobre: desbloqueio da política, habilitação de Assinaturas pendentes em testes e passos necessários para criar `POST /preapproval` no Brasil.

**Texto complementar para colar no chamado:**

> O Link de pagamento sandbox comum foi aprovado e recebido pela conta vendedora de teste. Já a criação de assinatura pendente por `POST /preapproval` retorna `403 PA_UNAUTHORIZED_RESULT_FROM_POLICIES`, com `x-request-id: 3e310b7176b4c142ce2c22a46c7e9756`, antes de criar qualquer recurso. Solicitamos o desbloqueio ou a instrução objetiva de configuração/escopo necessária para esse endpoint no ambiente de testes do Brasil.

## Atualização posterior — solução identificada no sandbox

A documentação oficial orientou a criação de uma aplicação dentro da própria conta vendedora fictícia e o uso do Access Token dessa aplicação, em vez do token da conta real com escopo de estágio. Após essa separação, a consulta somente leitura `/users/me` foi aceita e o fluxo `POST /preapproval` com `status: "pending"` criou uma pré-aprovação sandbox válida. O teste foi imediatamente revertido por `PUT /preapproval/{id}` com `status: "cancelled"`.

O teste reversível foi aprovado pelo sistema: houve criação de recurso pendente, nenhuma cobrança, nenhum pagamento e nenhum cliente real envolvido; o recurso foi cancelado ao final. A implementação também foi ajustada para não exigir `init_point` na resposta de cancelamento, pois a URL de checkout é necessária na criação, mas pode não ser retornada pela resposta de atualização de status. O checkout produtivo e os gates de ativação continuam fechados.

Com essa evidência, o chamado de suporte permanece preparado como contingência para o erro histórico de política, mas não é necessário para repetir o teste sandbox com a credencial correta. A abertura de cobrança produtiva ainda depende de revisão final, confirmação das regras comerciais/jurídicas e autorização manual do proprietário.


## Estado de acesso — 16/08/2026

A rota oficial de tickets foi verificada somente para leitura e redirecionou para a tela de login Mercado Livre/Mercado Pago. O ambiente de navegação desta sessão não deve ser usado para inserir CPF, senha, código, token ou resolver reCAPTCHA. O chamado continua preparado para ser aberto manualmente no Google Chrome do proprietário, usando a mensagem acima e sem anexar credenciais. Nenhuma submissão foi realizada e nenhum gate produtivo foi alterado.


## Resposta oficial recebida — Ticket WCS-45999

O suporte confirmou que o fluxo de Assinaturas com `status: pending` existe, mas em teste deve usar o `APP_USR` disponível na seção de credenciais de teste da aplicação, vinculado ao vendedor sandbox. Para esse produto, não devem ser usados tokens `TEST-` nem `X-scope: stage`; o `payer_email` deve ser o do comprador de teste correspondente e permanecer igual durante a autorização no checkout.

O cliente de Assinaturas foi ajustado para não adicionar automaticamente `X-scope: stage`. A suíte local, TypeScript e build passaram. Uma tentativa live única com opt-in expirou por `UND_ERR_CONNECT_TIMEOUT` antes de resposta do provedor; não houve criação, cobrança ou checkout. A confirmação live permanece pendente e não deve ser inferida a partir da resposta do suporte.
