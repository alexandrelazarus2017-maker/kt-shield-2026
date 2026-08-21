# Estado de domínio e operação — 16 de agosto de 2026

A consulta somente leitura a `https://techsec.manus.space` retornou HTTP 404. O domínio disponível e publicado do projeto continua sendo `https://kingstech-cfufadje.manus.space`. Não foi realizada alteração de domínio, compra, binding ou migração automática. A mudança para o prefixo `techsec` permanece dependente da disponibilidade no painel de domínios e de uma ação explícita de confirmação, para evitar interromper o endereço atual.

A infraestrutura técnica do projeto está em execução, mas não existe uma rotina persistente ativa. O callback de rascunhos está preparado; a frequência e a expiração precisam ser definidas antes de qualquer criação de agendamento.


## Verificação adicional — 16 de agosto de 2026

Uma nova consulta somente leitura não confirmou disponibilidade pública do prefixo `techsec`. O acesso HTTPS apresentou erro de protocolo TLS e a rota HTTP redirecionou para uma página externa de erro; isso não constitui provisionamento, binding ou disponibilidade do domínio. O domínio ativo continua `kingstech-cfufadje.manus.space`. Nenhuma alteração foi feita no painel, DNS ou publicação.

## Verificação HTTP/HTTPS adicional — 16 de agosto de 2026

A consulta somente leitura a `https://techsec.manus.space` respondeu **HTTP 404** via Cloudflare. A rota `http://techsec.manus.space` respondeu **HTTP 301** redirecionando para HTTPS, que continua em 404. O hostname existe na camada pública, mas não está associado à aplicação publicada do projeto neste momento. O domínio ativo permanece `kingstech-cfufadje.manus.space`; nenhuma migração, alteração DNS ou troca de domínio foi executada.
