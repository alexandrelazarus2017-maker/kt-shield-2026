# Integração KT-Shield 2026 com o Mercado Livre

## Conclusão executiva

A integração produtiva do KT-Shield com o Mercado Livre deve ser construída como uma aplicação multi-vendedor autorizada por OAuth 2.0. O vendedor precisa conceder acesso à aplicação KingsTech; a plataforma não deve receber nem armazenar a senha do vendedor. O fluxo recomendado para backend é o **Authorization Code Grant Server Side**, com `state` aleatório por tentativa, redirect URI HTTPS estático e PKCE quando habilitado na aplicação.[1]

A aplicação pode começar em escopo de leitura para reduzir risco. Escrita deve ser solicitada somente se uma função comprovadamente precisar alterar anúncios, pedidos ou outros recursos. Para operação offline, a documentação descreve `offline_access` e refresh token; esse token deve ser tratado como segredo de alto impacto, armazenado no servidor e isolado por vendedor. O access token expira e o refresh token é de uso único, sendo substituído por um novo refresh token a cada renovação.[1] [2]

## Padrão técnico recomendado

| Camada | Implementação segura para o KT-Shield |
|---|---|
| Identidade | OAuth 2.0 com conta principal do vendedor; não aceitar login de operador/colaborador quando o provedor rejeitar esse fluxo. |
| Redirecionamento | URL HTTPS fixa, exatamente igual à registrada no DevCenter; parâmetros variáveis devem usar `state`, não ser anexados ao redirect URI. |
| Proteção do fluxo | `state` imprevisível por tentativa e PKCE S256 quando habilitado. Validar estado antes da troca do código. |
| Tokens | Trocar o código no servidor; nunca enviar Client Secret, refresh token ou access token ao navegador, app móvel ou cliente. |
| Escopos | Solicitar leitura inicialmente; habilitar escrita somente para operações justificadas e aprovadas. |
| Multi-tenant | Associar tokens, user ID, publicações, pedidos e eventos a um `sellerId` interno; toda consulta deve exigir o tenant autenticado. |
| Notificações | Configurar URL HTTPS de retorno e selecionar somente os tópicos realmente necessários. Responder rapidamente, persistir o evento de forma idempotente e processar em fila segura. |
| Antifraude | Usar sinais autorizados de pedidos, pagamentos, itens, envios e mensagens como evidências; nunca transformar um sinal isolado em decisão automática de fraude. |
| Operação | Manter modo observação/read-only até validar payloads, limites, reprocessamento, revogação de token e isolamento entre vendedores. |

## Notificações e escopo do MVP

A documentação oficial de criação de aplicações lista tópicos como Orders, Messages, Items, Catalog, Shipments e Promotions, além de uma URL de retorno para notificações.[2] Isso não significa que todos devam ser ativados. Para o MVP do KT-Shield, a seleção deve ser mínima e revisada conforme o caso de uso real do vendedor. O primeiro estágio deve observar eventos relacionados a pedidos, pagamentos e envios que o provedor efetivamente disponibilizar para a aplicação, sem assumir que um tópico de notificação equivale a uma aprovação antifraude.

A aplicação deve registrar o evento recebido com identificador externo, `sellerId`, tópico, data de recebimento, hash de deduplicação e status de processamento. A resposta HTTP da notificação deve ser separada do processamento de negócio. Duplicatas, eventos fora de ordem, expiração ou revogação do token precisam ser tratados sem liberar acesso ou bloquear uma venda automaticamente.

## Limites atuais do projeto

O código KingsTech está hospedado e a arquitetura de segurança está preparada, mas a conexão produtiva com o Mercado Livre ainda não foi ativada. Ainda faltam o Client ID/Secret da aplicação do Mercado Livre em campos seguros, a URL de redirect HTTPS registrada, a autorização OAuth de uma conta de vendedor, a confirmação dos tópicos disponíveis para o caso de uso, os payloads reais e um banco isolado para testes de integração.

> A API do Mercado Livre fornece acesso autorizado a recursos da conta do vendedor; ela não transforma, por si só, um serviço externo em detector perfeito de fraude. O KT-Shield deve apresentar sinais, contexto e alertas com linguagem probabilística, mantendo revisão e decisão comercial sob controle do vendedor.

## Sequência segura para ativação futura

Primeiro, criar ou revisar a aplicação no DevCenter sob a conta proprietária e registrar a URL HTTPS fixa. Depois, implementar OAuth server-side com `state` e PKCE, armazenar tokens por vendedor e testar apenas leitura com usuário de teste. Em seguida, configurar notificações mínimas, validar eventos duplicados e fora de ordem e confirmar isolamento entre dois vendedores de teste. Só após esses testes o proprietário poderá revisar a ativação produtiva e decidir se algum escopo de escrita é necessário.

## Referências oficiais

[1]: https://developers.mercadolivre.com.br/pt_br/autenticacao-e-autorizacao — Mercado Livre Developers, “Autenticação e Autorização”, atualização indicada de 29/12/2025.

[2]: https://developers.mercadolibre.com.ni/pt_br/crie-uma-aplicacao-no-mercado-livre — Mercado Livre Developers, “Crie uma aplicação no Mercado Livre”, atualização indicada de 29/12/2025.

[3]: https://developers.mercadolivre.com.br/pt_br/notificacoes — Mercado Livre Developers, “Notificações”.

## Camada técnica implementada no projeto

O servidor agora possui uma camada dedicada em `server/mercadoLivreIntegration.ts`. Ela gera `state` aleatório, par PKCE S256, URL de autorização sem expor Client Secret, comparação de estado em tempo constante, parsing de notificações e chave determinística de deduplicação. Também foram registrados endpoints de preparação para OAuth e webhook em `/api/mercado-livre/oauth/start`, `/api/mercado-livre/oauth/callback` e `/api/mercado-livre/webhook`.

A camada é deliberadamente fechada: sem configuração oficial, o início do OAuth retorna `503`; o callback não armazena nem libera tokens; e notificações aceitas retornam `202` em modo `observation`, sem bloquear vendas, alterar anúncios, ativar clientes ou tomar decisões financeiras. Os testes cobrem geração OAuth/PKCE, state, deduplicação, status sem segredos e endpoints HTTP sem rede real.

### Persistência observável, sem token — 14 de agosto de 2026

As tabelas `mercado_livre_oauth_states` e `mercado_livre_notifications` foram criadas por migração não destrutiva. A primeira armazena apenas o hash de um `state` de uso único, sua expiração e o momento de consumo; a segunda preserva somente metadados técnicos de notificação e a chave de deduplicação. Nenhuma delas armazena senha, token, pedido, item ou dado de comprador.

Quando habilitado explicitamente para observação, o endpoint de início OAuth persiste o state antes de formar a URL de autorização. O callback consome o state uma vez e confirma somente que o código foi recebido; a troca por token permanece desligada. O webhook reserva a chave de deduplicação antes de responder e sinaliza entregas repetidas, mas não consulta recursos nem executa regras antifraude.

Para conexão real ainda são necessários `MERCADO_LIVRE_CLIENT_ID`, `MERCADO_LIVRE_CLIENT_SECRET`, `MERCADO_LIVRE_REDIRECT_URI`, autorização OAuth do vendedor e armazenamento persistente/seguro de tokens por vendedor. A existência desses requisitos não é uma falha de lógica: são credenciais e autorizações emitidas pelo próprio Mercado Livre e não podem ser inventadas pelo projeto.
