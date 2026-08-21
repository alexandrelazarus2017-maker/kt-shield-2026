# Validação produtiva do Mercado Pago — 15 de agosto de 2026

## Escopo

Esta verificação foi executada em modo somente leitura, sem criação de pagamento, assinatura, cobrança, estorno ou alteração de plano. O objetivo foi confirmar se a credencial produtiva configurada no servidor alcança a conta e os planos reais utilizados pelo checkout.

## Resultado da credencial produtiva

A consulta de perfil ao endpoint `GET https://api.mercadopago.com/users/me` retornou HTTP 200. A resposta foi filtrada para registrar apenas os identificadores técnicos necessários: conta Mercado Pago `3613759567`, país `BR` e site `MLB`. O Access Token não foi impresso, armazenado neste documento nem compartilhado na conversa.

> A validação confirma a identidade técnica da conta associada ao token configurado. O proprietário deve conferir no painel do Mercado Pago se o ID `3613759567` corresponde à conta empresarial correta antes de abrir cobrança real.

## Resultado dos planos produtivos

| Plano | ID do plano | Estado | Frequência | Valor recorrente confirmado |
|---|---|---|---|---:|
| Standard | `8aaff8eb35fd4eb0b395f9e1e30bd6bd` | active | 1 mês | R$ 149,90 |
| Professional | `5f91e9aa010a49418e54538a5e9167d8` | active | 1 mês | R$ 199,90 |
| Advantage | `c4ea92eecc144a3fafc931055d0e6df5` | active | 1 mês | R$ 249,99 |

Os três endpoints `GET /preapproval_plan/{id}` retornaram HTTP 200. Os nomes retornados pelo provedor foram `KT-Shield 2026 — Standard`, `KT-Shield 2026 — Professional` e `KT-Shield 2026 — Advantage`. A configuração confirmou recorrência mensal e estado `active` em todos os casos.

## Limites da validação

A consulta não confirma, por si só, a titularidade jurídica da conta, a configuração definitiva do webhook, a revisão profissional do contrato, a habilitação de Mercado Livre/Meta, a política de cancelamento ou a autorização final do proprietário. Também não testa uma cobrança real, deliberadamente.

A promoção de R$ 50,00 no primeiro ciclo não foi inferida a partir do plano recorrente: ela permanece controlada pela lógica de elegibilidade e pelo fluxo de pré-aprovação do projeto. O valor recorrente confirmado pelo provedor é o exibido na tabela acima.

## Próximo gate seguro

Antes da liberação produtiva, é necessário conferir no painel que a conta `3613759567` é a conta recebedora correta, confirmar o segredo e a URL do webhook, revisar o contrato com profissional habilitado e realizar uma única ativação controlada, sem cobrança de teste. Os gates produtivos permanecem desabilitados até essa confirmação final.

## Verificação do webhook publicado

Uma requisição de prova sem assinatura foi enviada sem dados financeiros reais ao endpoint publicado `POST /api/mercado-pago/webhook`. No servidor local, a rota respondeu HTTP 401 `Unauthorized`, comportamento esperado para uma requisição sem `x-signature`. No domínio público `https://kingstech-cfufadje.manus.space/api/mercado-pago/webhook`, a mesma prova respondeu HTTP 500 com a página genérica de erro do host, e os logs de produção não registraram a chegada da requisição.

Essa diferença indica um problema de publicação, roteamento do domínio ou proxy — não uma autorização para liberar cobrança. O checkout produtivo permanece bloqueado até que a rota publicada responda de forma consistente, idealmente HTTP 401 para uma prova sem assinatura e HTTP 200 somente para um evento Mercado Pago com assinatura válida.

## Revalidação após reinício

Após o reinício do serviço, a rota pública foi testada novamente. As variantes `/api/mercado-pago/webhook`, `/api/mercado-pago/webhook/` e a mesma rota com query string responderam HTTP 401 quando enviadas sem assinatura. Uma prova sintética, sem cobrança e sem evento real, foi assinada localmente com o segredo configurado e recebeu HTTP 200. O erro 500 não foi reproduzido na revalidação.

A prova sintética não autoriza ativação financeira; ela confirma somente que o endpoint publicado aceita a verificação HMAC e mantém o processamento produtivo sob os gates existentes.
