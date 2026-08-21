# Configuração final de lançamento controlado

## Ponto único

A ativação produtiva do KT-Shield 2026 está centralizada em `server/launchConfig.ts`. O painel administrativo expõe somente estado, bloqueadores e indicação de URLs configuradas; nenhum token ou segredo é retornado. A função `canActivateProduction` só retorna verdadeiro quando todos os portões técnicos e jurídicos estiverem explicitamente aprovados.

| Grupo | Campos necessários | Estado atual |
|---|---|---|
| Mercado Livre | `MERCADO_LIVRE_CLIENT_ID`, `MERCADO_LIVRE_CLIENT_SECRET`, `MERCADO_LIVRE_REDIRECT_URI`, `MERCADO_LIVRE_PROCESSING_ENABLED`, `MERCADO_LIVRE_CONTROL_PLANE_APPROVED` | Preparado, sem OAuth real conectado |
| Mercado Pago | `MERCADO_PAGO_ACCESS_TOKEN`, `MERCADO_PAGO_PUBLIC_KEY`, `MERCADO_PAGO_WEBHOOK_SECRET`, `MERCADO_PAGO_STANDARD_URL`, `MERCADO_PAGO_PROFESSIONAL_URL`, `MERCADO_PAGO_ADVANTAGE_URL`, `MERCADO_PAGO_PROCESSING_ENABLED` | Credenciais protegidas e URLs oficiais validadas; pré-aprovação pendente de testes bloqueada pelo provedor com HTTP 403 de política; processamento produtivo pendente |
| Meta | `META_WEBHOOK_VERIFY_TOKEN`, `META_APP_SECRET`, `META_PROCESSING_ENABLED`, `META_CONTROL_PLANE_APPROVED` | Webhook preparado; processamento produtivo pendente |
| Promoção | `KT_SHIELD_PROMOTION_STRATEGY=api_preapproval_after_eligibility`, `KT_SHIELD_PROMOTION_FLOW_VALIDATED`, `VITE_KT_SHIELD_PROMOTION_STRATEGY=api_preapproval_after_eligibility`, `VITE_KT_SHIELD_PROMOTION_FLOW_VALIDATED` | Obrigatório; servidor e frontend bloqueados até teste de primeira cobrança promocional e transição para recorrência normal |
| Governança | `KT_SHIELD_PROCESSING_ENABLED`, `KT_SHIELD_LEGAL_REVIEW_APPROVED` | Desativado até revisão e autorização |

## Sequência de publicação

Primeiro, confirmar no painel dos provedores as URLs, permissões, conta empresarial e eventos. Depois, inserir segredos exclusivamente em campos protegidos, registrar o redirect URI HTTPS do Mercado Livre e autorizar uma conta de vendedor por OAuth. Em seguida, testar webhooks em modo observação, confirmar deduplicação e isolamento por vendedor e revisar o contrato e a privacidade com profissional habilitado.

Somente após essa sequência o proprietário poderá alterar as flags de aprovação e solicitar o checkpoint de publicação. O checkpoint publica o código, mas não substitui autorização do provedor nem revisão jurídica. Sem todos os portões, a aplicação permanece publicada como pré-lançamento e responde em modo seguro.

### Gate adicional da promoção

O lançamento agora exige que a estratégia seja explicitamente identificada como `api_preapproval_after_eligibility` e que `KT_SHIELD_PROMOTION_FLOW_VALIDATED=true` seja definido **somente depois** de um teste reversível no provedor confirmar: reserva idempotente entre os 100 aprovados; cobrança inicial correta; transição para a mensalidade normal; cancelamento/estorno; e ausência de dupla ativação. URLs isoladas dos planos, por si só, não removem esse bloqueio.

## Registro de validação de pré-lançamento — 14 de agosto de 2026

Foram concluídos **98 testes automatizados**, com **4 testes opt-in omitidos** na suíte padrão por dependerem de ambiente externo ou isolado. A checagem de TypeScript e a build de produção foram aprovadas. Em leitura opt-in, cada URL oficial do Mercado Pago foi confirmada como destino de plano recorrente ativo com o valor mensal aprovado. Essa evidência confirma a disponibilidade técnica dos planos recorrentes; ela não valida a promoção do primeiro ciclo, não cria cobrança e não habilita processamento.

O teste de integração de banco sem mocks permanece bloqueado porque `TEST_DATABASE_URL` não está configurada. Nenhuma operação foi executada contra a base principal. A validação de payload real de cobrança autorizada, cancelamento, estorno, idempotência e transição promocional também permanece pendente de teste reversível oficial no provedor.

Em 15/08/2026, o token de testes foi aceito em consulta somente leitura, mas a criação de assinatura com pagamento pendente em `POST /preapproval` devolveu HTTP 403 com a mensagem “At least one policy returned UNAUTHORIZED.” antes de criar qualquer recurso. A documentação oficial relaciona essa mensagem a uma política de autorização e orienta acionar o suporte do provedor. O fluxo pendente continua sendo o modelo correto para gerar um link de pagamento; o bloqueio não deve ser contornado com token de cartão nem com checkout público. Consulte `docs/mercado-pago-validacao-reversivel-2026-08-15.md` e `docs/solicitacao-suporte-mercado-pago-preapproval.md`.

## Escopo de autorização operacional permanente

O proprietário autorizou o avanço autônomo em pesquisas, validações somente leitura, registros, testes locais e ajustes técnicos reversíveis. Essa autorização não remove os controles específicos de produção: a aplicação continuará sem criar cobranças, transferências, assinaturas, ativações de clientes, mensagens produtivas ou outras operações irreversíveis enquanto faltarem evidências oficiais, revisão jurídica e os gates correspondentes.

## O que não foi inventado

Nenhuma URL de checkout, credencial Mercado Livre, autorização OAuth, payload produtivo, parceria Meta ou aprovação jurídica foi criada artificialmente. Os campos existem para receber valores oficiais quando fornecidos pelo proprietário e pelos provedores.

## Atualização de validação — 15 de agosto de 2026

O Link de pagamento sandbox comum foi validado de ponta a ponta: uma venda fictícia de R$ 1,00 foi aprovada e confirmada na Atividade da conta vendedora de teste. Isso valida as contas sandbox, o checkout comum e o cartão de teste, mas não habilita assinaturas.

Com o comprador sandbox confirmado, uma única pré-aprovação pendente reversível foi executada e retornou HTTP 503 antes da criação de recurso. Não houve `init_point`, cobrança ou cancelamento. Assim, o bloqueio de `POST /preapproval` permanece até resposta oficial do Mercado Pago; as flags de processamento, promoção e checkout público continuam desabilitadas.
