# KT-Shield 2026 — Transição do pré-lançamento ao lançamento oficial

**Data de consolidação:** 15/08/2026  
**Estado comercial atual:** lançamento comercial assistido, com site público e Teste de Stress de duas horas disponíveis.  
**Estado financeiro atual:** bloqueado por projeto; não há checkout público automático, cobrança recorrente, ativação automática de cliente ou movimentação de valores.

> O produto **já está publicado e utilizável como experiência comercial inicial**. Para operar normalmente com assinaturas, automações externas e gestão antifraude conectada, ainda precisa passar pelos requisitos verificáveis abaixo. Nenhuma etapa exige gasto automático ou transfere ao cliente uma taxa interna da KingsTech.

## O que está pronto hoje

| Camada | Estado | Resultado concreto |
|---|---|---|
| Site institucional | Publicado | Home em `https://kingstech-cfufadje.manus.space` respondeu HTTP 200. |
| Contratação comercial | Ativa em modo assistido | Plano e aceite geram intenção autenticada e encaminham ao canal comercial oficial; não há cobrança automática. |
| Teste de Stress | Disponível | Sessão autenticada de duas horas, isolada por tenant e sem ativação financeira. |
| Planos e promoção | Modelados e testados | Regras para R$ 50,00 às primeiras 100 aprovações, desconto único de R$ 49,99 após o limite e recorrência normal estão no servidor. |
| Mercado Pago | Preparado | Credenciais de produção, URLs de planos, webhook HMAC, anti-replay, deduplicação e correlação por referência opaca estão implementados. |
| Segurança operacional | Ativa | O processamento falha fechado; assinaturas inválidas são recusadas e eventos permanecem somente leitura enquanto gates estiverem fechados. |
| Mercado Livre | Preparado | OAuth/PKCE, callback, deduplicação e modo observação existem, mas nenhuma loja real foi autorizada. |
| Meta/WhatsApp | Preparado | Endpoint com validação de assinatura e idempotência existe, mas não há número e credenciais produtivas ativados. |
| Qualidade | Validada | 97 testes automatizados aprovados, 4 testes opt-in omitidos por dependerem de recursos externos ou isolados e TypeScript sem erros. |

## O que impede o lançamento oficial

| Prioridade | Bloqueador verificável | Por que impede operação normal | Evidência necessária para removê-lo |
|---:|---|---|---|
| 1 | Permissão Mercado Pago para pré-aprovação pendente de testes | A promoção exige criar pré-aprovação controlada, cobrar o primeiro ciclo correto e transitar para a recorrência. Hoje o endpoint devolve HTTP 403 antes de criar recurso. | Resposta do Mercado Pago confirmando a permissão/configuração e teste reversível concluído: criação, cancelamento, primeiro ciclo, recorrência, estorno e evento oficial. |
| 2 | Revisão jurídica profissional | Contrato, privacidade, fidelidade de 12 meses, cancelamento, arrependimento e comunicação de oferta precisam de validação habilitada antes de contratação vinculante. | Parecer ou aprovação documentada do advogado responsável, com ajustes incorporados quando necessários. |
| 3 | OAuth real de pelo menos uma loja Mercado Livre | Sem autorização de vendedor, o KT-Shield não recebe dados/avisos reais de uma operação para trabalhar em modo observação. | `MERCADO_LIVRE_CLIENT_ID`, `MERCADO_LIVRE_CLIENT_SECRET`, redirect URI HTTPS e consentimento OAuth bem-sucedido de uma loja de teste ou piloto. |
| 4 | Meta/WhatsApp produtivo | O atendimento e os alertas não podem operar automaticamente sem número configurado, webhooks e credenciais oficiais. | Verify Token, App Secret, configuração do número, webhook validado e mensagem de teste autorizada. |
| 5 | Validação isolada de banco | A suíte com banco real está corretamente bloqueada sem `TEST_DATABASE_URL`; ela não deve tocar na base produtiva. | Banco de teste isolado e validação de concorrência/idempotência com dados temporários. |
| 6 | Aprovação explícita dos gates | O sistema foi desenhado para impedir liberação parcial ou acidental. | Evidências 1–5 arquivadas e autorização sequencial do proprietário para os gates abaixo. |

## Sequência segura para o lançamento oficial

| Fase | Ação | Responsável principal | Critério objetivo de término |
|---:|---|---|---|
| 1 | Enviar a solicitação técnica preparada ao suporte oficial do Mercado Pago. | KingsTech, pelo canal oficial autenticado. | O provedor informa a configuração válida para `POST /preapproval` pendente em testes ou oferece o procedimento equivalente. |
| 2 | Executar uma única bateria reversível no ambiente de testes. | Projeto, com credenciais oficiais já protegidas. | Pré-aprovação criada, cancelada e, se houver cobrança de teste, estornada; nenhum recurso de produção é criado. |
| 3 | Ajustar e validar a promoção no fluxo oficial. | Projeto. | Primeiras 100 aprovações recebem R$ 50,00 apenas no ciclo inicial; a 101ª recebe desconto único de R$ 49,99; recorrência posterior fica correta e idempotente. |
| 4 | Concluir revisão jurídica e incorporar ajustes aprovados. | Advogado e KingsTech. | Documento final aprovado para uso comercial e versão de aceite atualizada. |
| 5 | Conectar uma loja piloto do Mercado Livre em modo observação. | KingsTech e vendedor piloto. | OAuth autorizado, callback validado e notificações autenticadas sem decisão ou bloqueio automático. |
| 6 | Configurar atendimento/alertas da Meta em ambiente autorizado. | KingsTech. | Número, webhook e mensagem de teste verificados, sem resposta autônoma fora das regras aprovadas. |
| 7 | Executar teste de banco isolado e revisar logs. | Projeto. | Concorrência, deduplicação e transições financeiras confirmadas sem acesso à base principal. |
| 8 | Abrir gates em sequência e monitorar. | Proprietário, após as evidências. | Primeiros eventos confirmados, monitorados e com possibilidade de pausa imediata. |

## Gates que só devem ser ativados ao final

Depois de concluir as fases anteriores, as configurações abaixo podem ser alteradas nos campos seguros do projeto. Elas **não devem** ser definidas antecipadamente, pois a função central `canActivateProduction` requer que todos os grupos estejam consistentes.

| Grupo | Configurações de liberação |
|---|---|
| Governança | `KT_SHIELD_PROCESSING_ENABLED=true` e `KT_SHIELD_LEGAL_REVIEW_APPROVED=true` |
| Promoção | `KT_SHIELD_PROMOTION_STRATEGY=api_preapproval_after_eligibility`, `KT_SHIELD_PROMOTION_FLOW_VALIDATED=true`, `VITE_KT_SHIELD_PROMOTION_STRATEGY=api_preapproval_after_eligibility`, `VITE_KT_SHIELD_PROMOTION_FLOW_VALIDATED=true` |
| Mercado Pago | `MERCADO_PAGO_PROCESSING_ENABLED=true`, mantendo credenciais e URLs oficiais protegidas |
| Mercado Livre | Credenciais/OAuth configurados, `MERCADO_LIVRE_PROCESSING_ENABLED=true` e `MERCADO_LIVRE_CONTROL_PLANE_APPROVED=true` |
| Meta/WhatsApp | Credenciais configuradas, `META_PROCESSING_ENABLED=true` e `META_CONTROL_PLANE_APPROVED=true` |

## O que não bloqueia o lançamento oficial

O APK privado do **KingsTech Control**, a distribuição do **KT-Shield Lite** e o Reel final são complementos de produto/comunicação. Eles agregam valor, mas não são requisitos para o site, o Teste de Stress, a contratação formal, o webhook seguro ou a operação web. O Reel continua pendente exclusivamente porque a cota gratuita diária de geração de vídeo foi atingida; a capa, o roteiro e o primeiro quadro vertical já estão preparados.

## Decisão operacional recomendada

A KingsTech pode **continuar divulgando e captando interesse** no modo atual, direcionando pessoas ao site, ao Teste de Stress e à contratação assistida. O lançamento oficial com cobrança e operação conectada deve ocorrer somente após os seis bloqueadores da tabela serem removidos, com prioridade para a permissão de assinaturas de teste do Mercado Pago e a revisão jurídica. Essa ordem preserva a regra definida pelo proprietário: nenhum gasto, cobrança, transferência ou ativação irreversível acontece sem evidência oficial e autorização específica.

## Referências internas

| Documento | Uso |
|---|---|
| `docs/mercado-pago-validacao-reversivel-2026-08-15.md` | Registro técnico dos testes reversíveis e respostas do provedor. |
| `docs/solicitacao-suporte-mercado-pago-preapproval.md` | Texto pronto para o canal de suporte Mercado Pago, sem segredos. |
| `docs/dossie-encaminhamento-advogado-ktshield-2026.md` | Pacote para revisão jurídica profissional. |
| `docs/activation-runbook-owner.md` | Roteiro operacional de integrações e gates. |
| `docs/final-release-checklist.md` | Checklist de liberação e governança financeira. |
