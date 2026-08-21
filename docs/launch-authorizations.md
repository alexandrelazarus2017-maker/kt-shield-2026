# Autorizações pendentes para o lançamento — KT-Shield 2026

**Versão 1.0 — 14 de agosto de 2026**

Este documento separa o que já pode ser executado autonomamente no ambiente seguro do que depende de uma decisão, credencial ou validação do proprietário. Nenhum item abaixo constitui autorização automática.

| Área | O proprietário precisa confirmar | O projeto já mantém preparado |
|---|---|---|
| Mercado Pago | Conta empresarial, planos, preços, recorrência, política de cancelamento, URLs e credenciais oficiais | Checkout configurável, estados de pagamento, webhook com assinatura e processamento desativado por padrão |
| Mercado Livre | Aplicação oficial, OAuth, redirect URI, escopos, Client ID e Secret | Separação conceitual da camada de marketplace e documentação de requisitos |
| Meta/WhatsApp | Business Portfolio, WABA, número, app, token, verify token, App Secret, templates e autorização de produção | Endpoint HTTPS, desafio, assinatura, idempotência, flags de persistência/processamento e bloqueio pelo Control Plane |
| Jurídico | Revisão profissional do contrato, privacidade, fidelidade, cancelamento, arrependimento, inadimplência e retenção | Páginas públicas e rascunhos identificados como pendentes de revisão |
| Financeiro | Autorização específica de qualquer Pix, pagamento, investimento, fornecedor ou plano pago | Registro interno de reserva e regra de que o sistema não movimenta dinheiro |
| Operação | Aprovação da janela de lançamento, suporte, responsáveis e limites de teste | Checklist, modo seguro, logs e comunicação de pendências |

## Regra de fornecimento de credenciais

Credenciais devem ser inseridas somente nos campos seguros destinados a secrets. Não devem ser enviadas em mensagens comuns, documentos públicos, capturas de tela, testes ou código. O projeto deve armazenar apenas o mínimo necessário e nunca exibir tokens ou segredos no painel de status.

## Ordem de ativação

Primeiro, o proprietário confirma as contas e a política comercial. Depois, cada integração é configurada em ambiente controlado. Em seguida, são feitos testes reversíveis de webhook, aprovação, recusa, cancelamento, estorno e idempotência. Somente após a revisão dos resultados o proprietário decide se libera produção.

## Critério de bloqueio

Se faltar conta oficial, credencial, assinatura, URL, aceite jurídico, autorização de gasto ou teste reversível, a integração permanece em modo seguro. O site pode continuar em pré-lançamento e captação de interessados, mas não deve cobrar, ativar cliente, enviar mensagem produtiva ou declarar parceria/aprovação de terceiro.
