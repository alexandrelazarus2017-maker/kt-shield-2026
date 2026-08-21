# Roteiro único de ativação controlada — KT-Shield 2026

> **Estado atual:** o site e a infraestrutura estão publicados em pré-lançamento seguro. Este roteiro não cria cobrança, não autoriza transações e não substitui validação jurídica, contábil ou dos provedores.

## Objetivo

Este é o único roteiro operacional para sair do pré-lançamento e chegar a uma ativação controlada. Ele reúne os campos já preparados em `server/launchConfig.ts` e evita que integrações sejam ligadas parcialmente ou em ordem insegura.

## Princípio de segurança

Cada etapa abaixo deve ser concluída com valores **oficiais**, inseridos somente nos campos seguros do projeto. Senhas, Access Tokens, Client Secrets, assinatura secreta e códigos de autenticação não devem ser enviados em mensagens, documentos públicos ou capturas de tela.

| Ordem | Sistema | Ação do proprietário | Evidência esperada | Gate que continua fechado até confirmar |
|---:|---|---|---|---|
| 1 | Jurídico e contábil | Revisar contrato, privacidade, preço promocional, fidelidade, cancelamento, arrependimento, CNAE e regime aplicável. | Parecer/validação profissional arquivada pelo proprietário. | `KT_SHIELD_LEGAL_REVIEW_APPROVED` |
| 2 | Mercado Pago | No painel autenticado, abrir a aplicação **KT-Shield 2026 KingsTech** já existente e confirmar credenciais de produção, webhook e a modalidade de assinaturas. | Credenciais protegidas confirmadas; webhook HTTPS salvo; eventos compatíveis mapeados. | `MERCADO_PAGO_PROCESSING_ENABLED` |
| 3 | Mercado Pago | Criar ou obter as três URLs oficiais de checkout/assinatura que representem corretamente Standard, Professional e Advantage. | Uma URL pública oficial por plano, testada sem pagamento real. | `MERCADO_PAGO_STANDARD_URL`, `MERCADO_PAGO_PROFESSIONAL_URL`, `MERCADO_PAGO_ADVANTAGE_URL` |
| 4 | Mercado Pago | Executar no simulador os eventos de aprovação, cancelamento, estorno e cobrança recorrente autorizada; confirmar payload e assinatura válidos. | Registro de HTTP 200 read-only e campos suficientes para transição de estado. | Processamento de webhook permanece read-only. |
| 5 | Mercado Livre | Criar/confirmar aplicação oficial, cadastrar redirect URI HTTPS e autorizar uma loja de vendedor por OAuth. | Callback bem-sucedido e token armazenado apenas no servidor. | `MERCADO_LIVRE_CONTROL_PLANE_APPROVED` |
| 6 | Meta/WhatsApp | Confirmar número, webhook e credenciais; realizar teste autorizado de alerta para conta de teste. | Mensagem de teste recebida e registro auditável. | `META_CONTROL_PLANE_APPROVED` |
| 7 | Banco e aplicativo | Fornecer ambiente de teste isolado e, se desejado, validar o pacote móvel em um Android físico. | Teste reversível sem dados produtivos. | Não habilita cobrança nem antifraude. |
| 8 | Proprietário | Após o teste reversível do primeiro ciclo, registrar a estratégia `api_preapproval_after_eligibility` e validar o fluxo no servidor e no site público. | Evidência de que a primeira cobrança respeita a elegibilidade e a recorrência seguinte usa o preço normal. | `KT_SHIELD_PROMOTION_FLOW_VALIDATED`, `VITE_KT_SHIELD_PROMOTION_STRATEGY`, `VITE_KT_SHIELD_PROMOTION_FLOW_VALIDATED` |
| 9 | Proprietário | Revisar o painel de bloqueadores e autorizar, de modo explícito e sequencial, os gates produtivos. | Registro de autorização e todos os bloqueadores removidos. | `KT_SHIELD_PROCESSING_ENABLED` |

## Caminho atual no Mercado Pago

A aplicação já existe no painel de Desenvolvedores como **KT-Shield 2026 KingsTech**. A imagem enviada pelo proprietário identificou o número da aplicação **4865782073085370**. Esse identificador é de referência do painel; não é uma senha. A partir de **Integrações → Suas aplicações**, deve-se abrir a aplicação existente e localizar, sem revelar valores privados:

1. **Credenciais de produção**, para conferir se Access Token, Public Key e Client Secret estão disponíveis na conta correta.
2. **Webhooks**, para conferir a URL HTTPS já configurada e os tópicos de assinatura selecionados.
3. O produto de **Assinaturas/Planos**, para criar ou localizar os destinos públicos oficiais dos três planos. A área de credenciais não é, por si só, a fonte das URLs comerciais.

> Não criar um plano recorrente fixo de R$ 50,00. A promoção dos 100 primeiros exige fluxo que aplique o primeiro ciclo promocional e, em seguida, a recorrência normal, conforme a regra já testada no projeto.

## Mapeamento dos planos no projeto

| Plano | Primeiro ciclo após a promoção esgotar | Mensalidade recorrente | Campo da URL oficial |
|---|---:|---:|---|
| Standard | R$ 100,00 | R$ 149,99 | `MERCADO_PAGO_STANDARD_URL` |
| Professional | R$ 150,00 | R$ 199,99 | `MERCADO_PAGO_PROFESSIONAL_URL` |
| Advantage | R$ 200,00 | R$ 249,99 | `MERCADO_PAGO_ADVANTAGE_URL` |

A campanha de lançamento reserva R$ 50,00 somente para o primeiro ciclo dos **100 primeiros cadastros efetivados e aprovados**. Da 101ª adesão aprovada em diante, o primeiro ciclo recebe desconto único de R$ 49,99 e a recorrência segue o preço normal da tabela. A aplicação não deve consumir vaga por visualização, clique, promessa de pagamento ou cadastro incompleto.

### Gate público da promoção

O site somente reconhece a contratação direta como apta a prosseguir quando as duas configurações públicas estiverem alinhadas: `VITE_KT_SHIELD_PROMOTION_STRATEGY=api_preapproval_after_eligibility` e `VITE_KT_SHIELD_PROMOTION_FLOW_VALIDATED=true`. Essas variáveis **não devem** ser ativadas apenas porque os planos ou as URLs existem; elas exigem a evidência do teste reversível de primeiro ciclo, da transição para a recorrência normal e da contabilização idempotente das 100 vagas. O gate do servidor também permanece fechado até que as demais dependências de Mercado Pago, Mercado Livre, Meta e revisão jurídica sejam concluídas.

## Critério objetivo para ativação

O projeto só pode passar a operação produtiva quando a função `canActivateProduction` enxergar simultaneamente revisão jurídica aprovada, configuração e aprovação de Mercado Livre, Meta e Mercado Pago, URLs oficiais dos três planos e a flag global do proprietário. Se qualquer item faltar, o estado correto continua sendo pré-lançamento seguro.

## Referências internas

| Documento | Finalidade |
|---|---|
| `docs/final-launch-configuration.md` | Campos técnicos e gates centrais. |
| `docs/final-release-checklist.md` | Critérios de liberação e governança financeira. |
| `docs/owner-inputs-needed.md` | Dados a serem fornecidos sem segredos no chat. |
| `docs/mercado-pago-simulador-checklist.md` | Eventos e critérios de teste do webhook. |
| `docs/mercado-livre-integration-findings.md` | Integração OAuth, PKCE e notificações Mercado Livre. |
