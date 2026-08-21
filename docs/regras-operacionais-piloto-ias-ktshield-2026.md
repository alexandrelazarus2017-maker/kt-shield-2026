# Regras operacionais do piloto das três IAs

## Escopo do piloto

O piloto será técnico e não financeiro. Ele poderá coletar artefatos de fontes permitidas, classificar informações, comparar as duas análises e gerar sinais de possível fraude. Não poderá criar cobranças, aprovar pagamentos, cancelar assinaturas, bloquear pessoas ou alterar regras produtivas automaticamente.

## Autonomia operacional

Confirmações repetitivas podem ser omitidas quando a ação for reversível, local, não financeira e não envolver dados sensíveis. A execução seguirá o roteiro do piloto, corrigirá falhas encontradas e repetirá os testes necessários. A implementação produtiva das demais capacidades somente será avaliada após os critérios de sucesso do piloto serem atingidos e registrados.

## Credenciais e autenticação

Senhas, códigos privados, Access Tokens, Client Secrets e segredos de webhook não devem ser solicitados em mensagens comuns, armazenados em documentos ou expostos em logs. Se uma etapa exigir credencial que não esteja disponível por canal seguro, ela será pulada ou substituída por uma alternativa sem segredo.

CAPTCHA, reCAPTCHA, login, autorização de conta, controles antifraude, permissões de navegador e mecanismos de segurança não podem ser contornados. A alternativa correta é usar documentação, API autorizada, endpoint de leitura, teste local, fonte pública permitida ou aguardar intervenção legítima do proprietário.

## Critérios de sucesso

O piloto deverá registrar cobertura de fontes, integridade dos artefatos, deduplicação, latência, qualidade das classificações, concordância e divergência entre as duas análises, explicabilidade, taxa de falsos positivos observados, rastreabilidade e capacidade de rollback. A aprovação do piloto não equivale à aprovação jurídica, financeira ou comercial do produto.

## Regra de entrega

A comunicação externa deverá descrever o estado real. Antes da implementação verificável, o produto poderá dizer que possui arquitetura preparada para três camadas de inteligência. Somente após implementação, testes e registro de resultados será permitido declarar que trabalha com três inteligências de apoio à detecção. Mesmo então, a comunicação deverá afirmar que elas apoiam a análise e não garantem impedimento da fraude.
