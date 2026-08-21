# KT-Shield 2026 Lite — conceito de aplicativo para clientes

> Documento de produto e arquitetura preliminar. O Lite é opcional para clientes; o site continua sendo o canal principal. Nenhum dado real, alerta produtivo ou credencial é conectado por este documento.

## Separação de produtos

O **KingsTech Control** permanece como aplicativo administrativo privado e exclusivo do gestor do produto. O **KT-Shield 2026 Lite** seria uma superfície opcional para o cliente acompanhar a própria operação, receber alertas autorizados e executar verificações permitidas. O Lite não substitui o site, não administra outros vendedores e não acessa o Control Plane.

| Superfície | Usuário | Finalidade | Pode fazer |
|---|---|---|---|
| KingsTech Control | Gestor autorizado | Administração da plataforma | Ver métricas agregadas, integrações, operações editoriais e controles aprovados |
| Site KT-Shield | Cliente e público | Contratação, onboarding e uso web | Apresentar serviço, orientar cliente e disponibilizar fluxos web |
| KT-Shield Lite | Cliente autenticado | Acompanhamento móvel opcional | Ver alertas próprios, status, verificações permitidas e orientações |

## Escopo funcional do Lite

A primeira versão deve ser deliberadamente pequena. A tela inicial mostraria o estado da própria operação, alertas recentes autorizados, últimos eventos processados e um atalho para solicitar uma verificação. Uma tela de alerta poderia informar “Possível risco detectado”, horário, pedido ou identificador minimizado, categoria do evento, recomendação operacional e caminho para revisão humana. O Lite não deve exibir pesos, regras, código, evidências sensíveis, dados completos de compradores ou detalhes que permitam reconstruir o método antifraude.

O cliente poderia consultar o histórico limitado da própria loja, confirmar que recebeu um alerta, abrir orientação de revisão e configurar preferências de notificação. Ações irreversíveis, decisões de bloqueio, alteração de integração, cobrança, publicação no Secure Showcase e mudança de regras devem permanecer no site ou no Control Plane conforme a permissão correspondente.

## Isolamento por vendedor

Toda consulta do Lite deve ser vinculada ao identificador do tenant obtido da sessão autenticada no servidor, nunca a um `tenantKey` livremente informado pelo aplicativo. O servidor deve aplicar autorização por recurso e retornar somente dados pertencentes ao vendedor autenticado. Logs, notificações, cache local e respostas de API devem evitar mistura entre tenants. Logout deve remover dados locais e a troca de conta deve limpar o cache anterior.

## Alertas e privacidade

Alertas móveis devem ser transacionais, mínimos e configuráveis. O texto pode informar que existe um possível risco e orientar uma revisão, sem afirmar fraude consumada. Push notifications não devem incluir senha, token, dados completos de cartão, endereço integral, documento pessoal ou evidência privada; quando necessário, o push deve conter apenas um identificador curto e exigir abertura autenticada para detalhes.

O cliente deve controlar preferências de comunicação não essencial. A política de privacidade precisa esclarecer finalidade, base legal, retenção, provedores de notificação, atendimento a titulares e distinção entre alertas essenciais e marketing. O contrato e a política definitivos dependem de revisão jurídica antes de uso comercial.

## Autenticação e fallback

O Lite deve usar autenticação oficial do backend, sessão curta/renovável conforme a arquitetura aprovada e autorização server-side. Nenhum segredo de Meta, Mercado Pago, Mercado Livre ou Control Plane pode ser colocado no aplicativo. Se a API estiver indisponível, o app deve exibir estado de indisponibilidade sem fabricar números, alertas ou sucesso de verificação. O site permanece como canal de contingência.

## Distribuição e fases

A fase inicial pode ser um protótipo visual sem dados reais. Depois, deve haver um ambiente de teste com tenants controlados, autenticação e notificações de teste. Somente após revisão de segurança, privacidade, contrato e testes de isolamento seria considerada uma distribuição privada para clientes selecionados. Não há necessidade de publicar o Lite em loja antes de validar a demanda e a operação.

## Critérios de aceitação

O Lite somente deve avançar para uso real quando cada chamada exigir sessão, cada consulta for filtrada por tenant no servidor, notificações não expuserem dados excessivos, logout limpar o contexto local, falhas não gerarem dados simulados e o cliente não conseguir acessar ações administrativas. A implementação produtiva depende da API interna, política de retenção, canal de push, suporte e decisões comerciais da KingsTech.
