# KingsTech Technology & Security

## KT-Shield 2026

Este projeto contém o site institucional da KingsTech e a preparação full-stack para o KT-Shield 2026. O produto e a camada interna devem permanecer separados: o KT-Shield 2026 é a solução voltada ao vendedor; o KingsTech KT-Shield 2026 Control Plane supervisiona operação, auditoria, qualidade, custos e evolução controlada.

## Webhook Meta em modo seguro

O endpoint `/api/meta/webhook` valida o desafio e a assinatura `X-Hub-Signature-256`. A tabela `meta_webhook_events` fornece uma chave única para deduplicação distribuída. Uma primeira entrega assinada pode ser registrada; uma duplicata é reconhecida sem reprocessamento; e a indisponibilidade do banco retorna `503`, sem ser confundida com duplicata.

O processamento permanece bloqueado por padrão. Um caminho futuro só poderá ser liberado quando as duas flags operacionais estiverem ativas: `META_PROCESSING_ENABLED=true` e `META_CONTROL_PLANE_APPROVED=true`. Sem ambas, a resposta indica `processingBlocked=control_plane_not_approved`.

| Variável | Uso | Padrão seguro |
|---|---|---|
| `META_WEBHOOK_VERIFY_TOKEN` | Verificação do desafio inicial da Meta | Vazio até configuração oficial |
| `META_APP_SECRET` | Validação HMAC do webhook | Vazio até configuração oficial |
| `META_PERSIST_EVENTS` | Persistir eventos assinados para deduplicação | `false` |
| `META_PROCESSING_ENABLED` | Habilitar caminho de processamento futuro | `false` |
| `META_CONTROL_PLANE_APPROVED` | Aprovação operacional explícita | `false` |
| `META_ACCESS_TOKEN` | Chamadas Graph API e envio futuro | Não configurado |
| `META_PHONE_NUMBER_ID` | Número WhatsApp Business futuro | Não configurado |
| `META_WABA_ID` | Conta WhatsApp Business futura | Não configurado |

Nenhum token de acesso, número empresarial ou conta WhatsApp deve ser inventado. A ativação de chamadas externas depende da aplicação Meta escolhida pelo proprietário, permissões, endpoint HTTPS público e validação ponta a ponta.

## Validação local

Use `pnpm check` para a checagem TypeScript e `pnpm test` para a suíte Vitest. A suíte cobre autenticação, desafio Meta, assinatura HMAC, primeira entrega, duplicata, indisponibilidade da persistência, trava do Control Plane e teste HTTP/Express real.

## Limites atuais

O endpoint não envia mensagens, não executa scoring de produção, não cancela pedidos, não acessa contas externas e não substitui revisão jurídica ou autorização do proprietário. A política de privacidade disponível no site permanece um rascunho operacional até confirmação do controlador, canal de contato, retenção e revisão profissional.
