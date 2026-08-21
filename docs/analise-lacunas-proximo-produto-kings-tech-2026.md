# Análise de lacunas e próximo produto KingsTech — 2026

## Síntese executiva

A oportunidade mais defensável não é prometer uma “IA que impede qualquer fraude”. As fontes oficiais apontam para problemas operacionais recorrentes e mensuráveis: MFA incompleto, software desatualizado, backups não testados, ausência de logging, planos de resposta pouco exercitados e baixa capacidade de pequenas empresas para organizar evidências [1] [2]. A melhor hipótese de próximo produto é uma camada de **readiness operacional**, que transforma essas lacunas em checklists, exercícios e relatórios privados, com implementação inicial sem credenciais externas.

## Lacunas prioritárias

| Lacuna observada | Evidência orientadora | Produto possível | Potencial comercial | Risco e limite |
| --- | --- | --- | --- | --- |
| Identidade e MFA incompletos | CISA recomenda MFA em contas críticas e preferência por métodos resistentes a phishing [1] | KT-Access Review | Alto: dor recorrente e MVP simples | Não bloquear conta nem alterar permissões automaticamente |
| Backups existem, mas não são restaurados em teste | CISA recomenda testar restaurações e alinhar recuperação ao objetivo do negócio [2] | KT-Recovery Readiness | Alto: valor percebido por continuidade | Não armazenar backup nem prometer recuperação |
| Plano de resposta não é exercitado | CISA recomenda plano executável e exercícios de mesa [3] | KT-IR Drill | Médio-alto: serviço recorrente educativo | Não substituir resposta profissional ou autoridade |
| SaaS e fornecedores ampliam a superfície | Guias de segurança recomendam inventário, logging e revisão de terceiros [2] | KT-Vendor Signal | Médio: bom para planos Professional/Advantage | Não publicar score de fornecedor nem decidir contratação |
| Phishing e golpes mudam rapidamente | CISA e Anatel destacam treinamento recorrente e evolução das táticas [4] [5] | KT-Phish Desk | Alto: entrada simples e forte aderência ao KT-Shield | Não abrir anexos nem classificar como certeza |
| Pequenos agentes precisam organizar LGPD | ANPD prevê registro simplificado, política simplificada e medidas essenciais, sem eliminar obrigações da LGPD [6] | KT-LGPD Lite | Médio: venda consultiva e complementar | Não emitir parecer jurídico ou declaração de conformidade |

## Produto recomendado

O produto recomendado para desenvolvimento prioritário é o **KT-Ready**, uma suíte de prontidão operacional composta por quatro módulos: KT-Hygiene Check, KT-Recovery Readiness, KT-IR Drill e KT-Access Review. O primeiro e o segundo já possuem núcleos determinísticos implementados no piloto. O terceiro foi implementado como simulador educativo. O quarto deve ser o próximo módulo técnico, porque completa o ciclo básico de identidade, continuidade e resposta sem exigir integração externa.

A proposta comercial deve ser baseada em organização, evidência e revisão, não em retorno financeiro garantido. Uma estrutura inicial poderia oferecer um diagnóstico educativo gratuito limitado, um pacote de relatório privado para pequenas empresas e um plano avançado com exercícios, histórico e revisão administrativa. Valores só devem ser definidos depois de estimar suporte, armazenamento, quantidade de execuções e revisão jurídica.

## Critérios de lucratividade sustentável

“Mais lucrativo” será tratado como **melhor relação entre necessidade, disposição provável de pagamento, custo de suporte, risco regulatório e reutilização técnica**. KT-Ready aparece na frente porque reaproveita o pipeline atual, pode funcionar sem credenciais, é explicável e atende três dores reconhecidas por fontes oficiais. KT-Phish Desk tem boa porta de entrada, mas exige cuidado com upload de mensagens e anexos. KT-Access Review pode gerar valor maior, porém integrações com provedores de identidade aumentam o custo e a responsabilidade. KT-Vendor Signal é promissor para planos empresariais, mas precisa de governança contra reputational harm.

## Próximos módulos técnicos

O próximo módulo a ser criado é **KT-Access Review**: inventário manual de sistemas, indicador de MFA, privilégio administrativo, última revisão e ação recomendada. Não terá login em contas de terceiros, não consultará pessoas externas e não alterará permissões. Em seguida, a suíte deverá receber um relatório unificado, histórico de exercícios e um modo de exportação para revisão humana.

## Conclusão

A recomendação é construir o próximo produto como uma plataforma de prontidão e governança operacional para pequenas empresas brasileiras. Ela pode complementar o KT-Shield sem confundir detecção de sinais com decisão automática. A divulgação deve comunicar “organizar, revisar e preparar”, evitando “garantir, impedir ou identificar criminosos”.

## Referências

[1]: https://www.cisa.gov/cyber-guidance-small-businesses "CISA — Cyber Guidance for Small Businesses"

[2]: https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business "CISA — Secure Your Business"

[3]: https://www.cisa.gov/topics/cyber-threats-and-response/incident-response "CISA — Incident Response"

[4]: https://www.cisa.gov/resources-tools/resources/four-cybersecurity-essentials-businesses "CISA — Four Cybersecurity Essentials for Businesses"

[5]: https://www.gov.br/anatel/pt-br/assuntos/dicas-contra-fraudes/dicas-de-seguranca-contra-fraudes "Anatel — Dicas de Segurança contra Fraudes e Golpes"

[6]: https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/regulamentacoes-da-anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022 "ANPD — Resolução CD/ANPD nº 2/2022"

## Nova frente identificada: exposição e governança

A CISA mantém o catálogo KEV para vulnerabilidades com evidência de exploração ativa, o que cria uma oportunidade clara para um produto que ajude pequenas empresas a comparar seu inventário manual com sinais de prioridade, sem executar varredura intrusiva [7]. O NIST também mantém uma orientação específica para pequenas empresas e uma estrutura de gerenciamento de risco de IA, indicando que inventário, prioridade, governança e transparência são pontos de entrada mais defensáveis do que promessas de automação total [8] [9].

A hipótese adicional é **KT-Exposure Brief**: o cliente registra ativos e versões de forma minimizada; o sistema organiza alertas públicos relevantes, pergunta se o ativo está presente e gera uma fila de revisão. O MVP não acessa redes, não testa portas, não explora vulnerabilidades e não altera configurações. A evolução futura poderia incluir integração somente leitura, com consentimento e escopo técnico documentado.

| Hipótese | Aderência técnica atual | Potencial comercial relativo | Próximo passo |
| --- | --- | --- | --- |
| KT-Ready | Alta; módulos já iniciados | Alto | Unificar relatórios e histórico |
| KT-Exposure Brief | Média; exige catálogo e curadoria | Alto | Implementar normalização de CVE/KEV sem scanner |
| KT-Phish Desk | Alta; aproveita minimização e alertas | Alto | Criar triagem de texto sem anexos |
| KT-Access Review | Alta; núcleo manual implementado | Médio-alto | Adicionar relatório privado e revisão |
| KT-LGPD Lite | Média; depende de escopo jurídico claro | Médio | Criar inventário simplificado sem parecer |

[7]: https://www.cisa.gov/known-exploited-vulnerabilities-catalog "CISA — Known Exploited Vulnerabilities Catalog"

[8]: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1300.pdf "NIST — Small Business Cybersecurity Quick Start Guide"

[9]: https://www.nist.gov/itl/ai-risk-management-framework "NIST — AI Risk Management Framework"

## Módulo adicional implementado: KT-Phish Desk

O KT-Phish Desk foi iniciado como um núcleo determinístico para triagem de texto. Ele identifica sinais observáveis, como urgência, pedido de credencial, solicitação de pagamento, referência a link e possível personificação. O módulo não abre anexos, não acessa links, não envia alertas externos, não bloqueia contas e não classifica uma pessoa como fraudadora. O resultado é uma recomendação de pausa e confirmação por canal oficial, com aviso explícito de que ausência de sinal não prova segurança.

## Atualização de sondagem — 16 de agosto de 2026

A orientação da CISA para pequenas e médias empresas reforça um conjunto de necessidades práticas que pode ser convertido em módulos de baixo custo: treinamento contra phishing, senhas fortes, MFA resistente a phishing, atualização de software, logging, backup, criptografia, plano de resposta e continuidade operacional. A mesma orientação destaca que planos de resposta devem ser exercitados e que configurações SaaS podem ser avaliadas com ferramentas específicas [1].

Uma análise de ameaças para SMBs publicada pela Kaspersky em junho de 2026 descreve uma expansão de iscas que imitam ferramentas de IA, mensageiros e softwares de escritório. O relatório registra 33.352 ataques detectados contra usuários SMB nos quatro primeiros meses de 2026 que se disfarçavam de cinco serviços populares de IA, além de 414.736 ataques que imitavam aplicativos de comunicação no mesmo período [2]. Esses números são telemetria da Kaspersky, não uma estimativa universal do mercado; servem como sinal de prioridade para educação e triagem, não como promessa de risco individual.

A Mastercard também publicou em junho de 2026 um quiz de avaliação para pequenas empresas, com relatório e passos de melhoria. Isso valida a utilidade comercial de experiências simples de autoavaliação, mas também indica que a KingsTech deve diferenciar seu produto por governança, explicações, privacidade e integração segura com os módulos KT-Ready [3].

| Lacuna observada | Hipótese de produto KingsTech | Escopo seguro inicial |
| --- | --- | --- |
| Falsos aplicativos de IA e mensageiros | KT-Trust Install | Checklist educativo de origem oficial, permissões e verificação de domínio; sem instalar, abrir ou analisar executáveis |
| MFA, logging e configuração SaaS | KT-SaaS Baseline | Inventário manual de controles e relatório de lacunas; sem conectar contas externas |
| Plano de resposta e continuidade | KT-Continuity Drill | Exercício guiado por cenário, evidências e responsáveis; sem executar ações em sistemas |
| Autoavaliação simples para SMB | KT-Ready Scorecard | Questionário minimizado com explicações e plano de ação; sem auditoria ou certificação |

### Referências

[1] [CISA — Secure Your Business](https://www.cisa.gov/audiences/small-and-medium-sized-businesses/secure-your-business)

[2] [Kaspersky Securelist — Inside the 2026 SMB threat landscape](https://securelist.com/smb-threat-report-2026/120357/)

[3] [Mastercard — How cybersecure is your small business?](https://www.mastercard.com/global/en/news-and-trends/stories/2026/small-business-cybersecurity-assessment.html)

## Módulo implementado: KT-Trust Install

O KT-Trust Install transforma a lacuna de falsos aplicativos de IA e mensageiros em um checklist educativo de origem, pressão por download, permissões, links e pedidos de credenciais. O núcleo aceita apenas texto limitado, não abre links, não executa arquivos, não instala software e não acessa contas externas. A saída é uma recomendação de pausa e confirmação independente, nunca uma certificação de autenticidade ou decisão sobre uma pessoa.

## Módulo implementado: KT-SaaS Baseline

O KT-SaaS Baseline organiza uma avaliação manual de MFA, logging, compartilhamento, contas órfãs, responsáveis e revisão de fornecedor. Ele calcula uma pontuação explicável apenas a partir das respostas informadas, redige notas que pareçam conter segredos e devolve lacunas acionáveis. Não conecta contas, não muda configurações, não testa permissões e não emite certificação ou atestado de conformidade.

## Módulo implementado: KT-Continuity Drill

O KT-Continuity Drill transforma a necessidade de exercitar resposta e continuidade em roteiros guiados para ransomware, indisponibilidade de nuvem, indisponibilidade de pagamentos e ausência de pessoa-chave. Cada cenário solicita responsável, resposta e evidência de teste, sem isolar sistemas, restaurar backups, enviar comunicações ou alterar configurações. O módulo é educativo e não substitui um plano formal de resposta, consultoria técnica ou orientação jurídica.

## Módulo implementado: KT-Ready Scorecard

O KT-Ready Scorecard oferece uma autoavaliação educativa sobre identidade e MFA, backup, resposta, continuidade, treinamento e fornecedores. A pontuação é explicável, limitada a respostas manuais e acompanhada por lacunas e próximos passos. O módulo não coleta credenciais, dados de cartão ou conteúdo de backup, não executa alterações e não representa auditoria, certificação, conformidade jurídica, seguro ou garantia de segurança.
