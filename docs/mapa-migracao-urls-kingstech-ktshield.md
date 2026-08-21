# Mapa de migração de URLs — KingsTech / KT-Shield 2026

**Status em 19 de agosto de 2026:** o domínio atual continua publicado em `https://kingstech-cfufadje.manus.space`. O domínio pretendido `https://kingstech-ktshield.manus.space` ainda não está provisionado e respondeu HTTP 404 na verificação externa. A interface de personalização também indicou que o subdomínio customizado depende de recurso de plano, temporariamente indisponível até 24/08/2026 durante backup de dados. Nenhuma referência operacional deve ser trocada antes de o novo domínio responder HTTPS normalmente.

## Decisão atual — aguardar disponibilidade

O responsável determinou que não haverá gasto de verba com plano por assinatura. Assim, a migração para `kingstech-ktshield.manus.space` permanece em espera até retorno da plataforma sem custo ou futura decisão sobre aquisição de domínio próprio.

Enquanto essa dependência externa existir, o endereço público de continuidade é `https://kingstech-cfufadje.manus.space`. Nenhuma URL de Meta, Mercado Pago, redes sociais ou conteúdo público deve ser alterada antes de nova decisão e validação do domínio escolhido.

| Superfície | Endereço atual | Endereço de destino após provisionamento | Ação segura |
| --- | --- | --- | --- |
| Site institucional | `https://kingstech-cfufadje.manus.space` | `https://kingstech-ktshield.manus.space` | Atualizar domínio gerenciado e testar HTTPS. |
| Callback Meta | `https://kingstech-cfufadje.manus.space/api/meta/webhook` | `https://kingstech-ktshield.manus.space/api/meta/webhook` | Atualizar no painel Meta e repetir o desafio antes de assinar eventos. |
| Webhook Mercado Pago | `https://kingstech-cfufadje.manus.space/api/mercado-pago/webhook` | `https://kingstech-ktshield.manus.space/api/mercado-pago/webhook` | Atualizar no painel Mercado Pago e validar assinatura sem criar cobrança. |
| Retorno de assinatura | `https://kingstech-cfufadje.manus.space/assinatura` | `https://kingstech-ktshield.manus.space/assinatura` | Usar somente quando o checkout automático for formalmente liberado. |
| Links de redes sociais | Site atual em bios e posts | Novo site institucional | Atualizar perfis, biografias e materiais somente após o destino responder. |

## Sequência de ativação

O prefixo `kingstech-ktshield` deve ser provisionado nas configurações de domínio do projeto. Depois de o domínio responder HTTPS, o callback Meta deve ser atualizado e validado primeiro. Em seguida, deve-se atualizar o webhook e os retornos do Mercado Pago, fazendo apenas verificações sem cobrança. Por fim, os links do site, materiais de mídia e redes sociais podem apontar ao novo endereço.

> A mudança de URL não habilita cobrança, resposta automática ou processamento financeiro. Esses controles continuam deliberadamente bloqueados até confirmação de evento Meta, revisão aplicável e autorização comercial explícita.

## Validação interna concluída

Após a preparação de migração, a checagem de tipos concluiu sem erros, a suíte registrou 48 arquivos e 156 testes aprovados, com cinco arquivos e seis testes de integração externa explicitamente ignorados, e o build de produção foi concluído. Nenhuma dessas validações criou cobrança, assinatura, cliente, mensagem Meta ou publicação em rede social.

## Referência

[1] [Manus — Custom Domains](https://manus.im/docs/website-builder/custom-domains)
