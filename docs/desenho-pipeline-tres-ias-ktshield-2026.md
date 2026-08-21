# Desenho do pipeline das três inteligências — KT-Shield 2026

## Objetivo

O pipeline terá três camadas separadas. A **IA Analista A** e a **IA Analista B** examinam sinais de vendas, pagamentos, chargebacks e artefatos de ameaça. A **IA Coletora de Ameaças** acompanha fontes públicas e permitidas para localizar novos padrões documentados de fraude. A coletora não decide sobre vendas e não altera regras; ela entrega artefatos normalizados às duas analistas.

> O resultado operacional será “possível fraude detectada” ou “padrão de ameaça identificado”. O pipeline não promete impedir a fraude, não executa arquivos suspeitos, não bloqueia pessoas e não libera ou recusa pagamentos automaticamente.

## Fluxo principal

| Etapa | Responsável | Entrada | Saída | Controle |
|---|---|---|---|---|
| 1. Coleta | IA Coletora de Ameaças | RSS, APIs e páginas públicas permitidas | Artefato bruto com URL, título, data e fonte | Termos de uso, limites, atribuição e allowlist |
| 2. Normalização | Serviço de ingestão | Artefato bruto | Registro com idioma, tema, vetor, país e hash | Sanitização, tamanho máximo e deduplicação |
| 3. Classificação | IA Coletora | Registro normalizado | Categorias como phishing, Pix, boleto, cartão, engenharia social, malware ou chargeback | JSON Schema, fonte obrigatória e nível de confiança |
| 4. Distribuição | Pipeline interno | Artefato classificado | Pacote minimizado para Analista A e Analista B | Sem segredos, credenciais ou dados de comprador |
| 5. Análise A | Motor de regras e sinais | Pacote de ameaça + sinais transacionais permitidos | Indicadores e recomendação estruturada | Regras versionadas e determinísticas |
| 6. Análise B | LLM server-side | Mesmo pacote da Análise A | Evidências, incertezas e recomendação independente | Modelo, prompt e versão registrados |
| 7. Comparação | Serviço de avaliação | Resultados A e B | Concordância, divergência e necessidade de revisão | Divergência sempre eleva a revisão |
| 8. Curadoria | Operador autorizado | Pacote completo | Publicado, arquivado, rejeitado ou regra candidata | Auditoria e justificativa obrigatórias |
| 9. Comunicação | Aplicação | Item publicado | Alerta contextual ao cliente autorizado | Fonte, data, linguagem não acusatória |

## Artefato de ameaça

Cada artefato deve conservar `source_url`, `source_name`, `published_at`, `collected_at`, `title`, `summary`, `language`, `country_or_region`, `fraud_category`, `attack_vector`, `observables`, `confidence`, `content_hash`, `version` e `review_status`. O sistema deve guardar o link e os metadados necessários, evitando copiar integralmente material protegido ou armazenar anexos perigosos sem necessidade.

Os `observables` podem incluir domínios fraudulentos publicados pela fonte, padrões textuais de phishing, nomes de campanhas, canais de abordagem, tipos de pagamento explorados e indicadores defensivos. Não devem incluir instruções operacionais para realizar fraude, credenciais, dados de vítimas ou material executável não analisado.

## Produto entregue ao cliente

O cliente recebe um alerta claro, com a fonte original, data de publicação, descrição do padrão, sinais que podem ser observados na operação e recomendações defensivas. A mensagem deve usar linguagem probabilística e não acusatória, como “foi identificado um padrão compatível com possível fraude”. A comunicação deve deixar claro que o alerta é inteligência preventiva e não uma confirmação de crime.

## Regras de segurança

A coletora deve trabalhar apenas com fontes permitidas e conteúdo defensivo. O pipeline não deve acessar ambientes clandestinos, burlar autenticação, testar sistemas de terceiros, baixar e executar arquivos, coletar dados pessoais em excesso ou mudar regras de produção por iniciativa própria.

A atualização de uma regra segue quatro estados: `candidate`, `offline_tested`, `approved_for_review` e `published`. A passagem para `published` depende de operador autorizado, teste documentado, versão, data de expiração e possibilidade de rollback. Nenhuma regra pode criar cobrança, cancelar serviço, bloquear pessoa ou comunicar acusação sem decisão humana e base operacional definida.

## Indicadores de qualidade

A avaliação deve medir tempo entre publicação da fonte e alerta, taxa de duplicação, cobertura de categorias, qualidade da classificação, proporção de alertas confirmados na curadoria, divergência entre os analistas, clareza da explicação e taxa de falsos positivos. Esses indicadores medem a utilidade do sistema; não autorizam decisões financeiras automáticas.

## Fontes iniciais permitidas

O piloto pode começar com CISC/Gov.br, CERT.br e CISA, preservando URL, data e atribuição. O CISC publica alertas de golpes digitais; o CERT.br mantém estatísticas e categorias de incidentes notificadas voluntariamente; e a CISA publica advisories com filtros por ameaça, setor e técnica. A allowlist deve ser revisada antes de adicionar novas fontes.

## Decisão de viabilidade

O desenho é viável como piloto server-side e periódico. A parte de ingestão pode usar HTTP/RSS permitido e o Heartbeat do projeto; a classificação e a comparação podem usar LLM server-side com saída estruturada. A persistência exigirá tabelas para artefatos, indicadores, resultados de analistas, comparação, curadoria e versões de regras. A implementação deve começar somente após a aprovação do desenho e a definição das fontes permitidas.
