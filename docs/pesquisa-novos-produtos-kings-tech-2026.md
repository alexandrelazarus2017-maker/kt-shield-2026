# Pesquisa de novas oportunidades de produtos KingsTech — 2026

## Objetivo

Esta pesquisa identifica extensões de baixo custo para a suíte KingsTech, sem prometer prevenção absoluta, sem criar policiamento privado e sem transformar sinais em decisões automáticas contra pessoas. As oportunidades foram derivadas de necessidades recorrentes descritas por fontes oficiais: higiene digital, phishing, autenticação multifator, atualização de software, resposta a incidentes, registro simplificado de tratamento de dados e comunicação segura.

## Sinais de mercado e de necessidade

A FTC recomenda, para pequenas empresas, atualizar software, realizar backups, usar senhas fortes, MFA, treinamento recorrente, plano de resposta e autenticação de e-mail SPF/DKIM/DMARC [1]. A CISA resume quatro práticas essenciais: treinamento contra phishing, senhas fortes, MFA e atualização de software [2]. O relatório DBIR 2026 da Verizon destaca vulnerabilidades de software, ransomware, ataques ampliados por IA e maior exposição de dispositivos móveis como temas de risco para organizações [3].

No Brasil, a ANPD prevê tratamento diferenciado para agentes de pequeno porte, mas ressalva que a flexibilização não elimina as obrigações da LGPD; a Resolução CD/ANPD nº 2/2022 admite registro simplificado e política simplificada de segurança, mantendo medidas técnicas e administrativas essenciais [4]. A própria ANPD disponibiliza guia, checklist e modelo de registro para pequenos agentes [5]. A Polícia Federal descreve fraudes bancárias online, phishing, sites falsos, malware e extorsão digital como categorias relevantes, e recomenda preservar evidências, manter sistemas atualizados, usar MFA e realizar backups [6]. A Anatel também enfatiza que as táticas mudam com frequência e que informação, privacidade e canais institucionais são parte da resposta [7].

## Produtos priorizados

| Prioridade | Produto | Problema atendido | MVP sem custo de infraestrutura | Relação com KT-Shield | Limite obrigatório |
| --- | --- | --- | --- | --- | --- |
| 1 | **KT-Hygiene Check** | Pequenas empresas não sabem se cobrem MFA, atualizações, backups e senhas | Checklist web, evidências manuais, score de maturidade não financeiro e plano de ação | Complementa o diagnóstico de risco com higiene operacional | Não é certificação nem auditoria formal |
| 2 | **KT-Phish Desk** | Equipes recebem links, anexos e mensagens suspeitas | Caixa de triagem com redator de dados, checklist de sinais e orientação defensiva | Alimenta a coletora de ameaças com artefatos minimizados | Não abrir anexos suspeitos nem prometer classificação perfeita |
| 3 | **KT-Domain Guard** | Domínios podem ser imitados ou ter autenticação de e-mail incompleta | Guia SPF/DKIM/DMARC, verificação de DNS somente leitura quando autorizada e relatório | Reduz risco de falsificação de marca e phishing | Não alterar DNS sem autorização explícita do proprietário |
| 4 | **KT-Incident Kit** | Empresas não têm roteiro para preservar evidências e responder a incidentes | Gerador de checklist, linha do tempo, contatos e pacote de evidências | Complementa chargeback e incidentes sem atribuir culpa | Não substituir autoridade, perícia ou advogado |
| 5 | **KT-LGPD Lite** | Pequenos agentes precisam organizar operações de tratamento e medidas essenciais | Registro simplificado, inventário de dados minimizados e checklist baseado na ANPD | Controla minimização e governança do próprio produto | Não emitir parecer jurídico nem declarar conformidade automática |
| 6 | **KT-Mobile Shield** | Dispositivos móveis estão expostos a phishing e golpes por mensagem | Checklist mobile, biblioteca de alertas e treinamento curto para equipes | Estende a inteligência de ameaças para canais móveis | Não coletar conteúdo pessoal sem base, finalidade e consentimento |
| 7 | **KT-Vendor Signal** | Terceiros e fornecedores ampliam a superfície de risco | Questionário de segurança, matriz de evidências e revisão humana | Usa a camada analítica para organizar riscos de fornecedores | Não atribuir score público ou bloquear fornecedor automaticamente |
| 8 | **KT-Trust Content** | Empresas precisam comunicar riscos sem alarmismo | Gerador de comunicados, avisos e conteúdos educativos aprováveis | Alimenta o pacote de divulgação e a coletora de notícias | Todo conteúdo externo permanece rascunho até revisão humana |

## Sequência recomendada

A primeira implementação deve ser **KT-Hygiene Check**, porque pode ser entregue com formulário, regras determinísticas e relatório, sem depender de credenciais externas ou dados sensíveis. Em seguida, **KT-Phish Desk** e **KT-Incident Kit** aproveitam diretamente o pipeline já implementado para minimização, evidência, revisão humana e alertas defensivos. **KT-LGPD Lite** deve ser tratado como produto de organização e educação, não como aprovação jurídica.

O segundo bloco deve incluir **KT-Domain Guard** e **KT-Mobile Shield**, mas somente em modo de consulta e orientação até que o proprietário autorize qualquer integração com DNS, e-mail, provedores de mensagens ou contas de terceiros. **KT-Vendor Signal** deve permanecer privado, explicável e sem decisão automática. **KT-Trust Content** pode ser usado imediatamente para preparar campanhas, desde que a saída seja rascunho e não postagem.

## Critérios de seleção

Cada produto deve ser inicialmente implementado como fluxo reversível, com dados minimizados, logs sem segredos, revisão humana, testes Vitest e documentação de limites. Não serão criadas integrações pagas, anúncios, cobranças ou rotinas persistentes sem autorização específica. Nenhuma solução deve usar reconhecimento facial, consultar mandados, identificar pessoas como criminosas ou compartilhar histórico de suspeita entre empresas.

## Referências

[1]: https://www.ftc.gov/business-guidance/small-businesses/cybersecurity "FTC — Cybersecurity for Small Business"

[2]: https://www.cisa.gov/resources-tools/resources/four-cybersecurity-essentials-businesses "CISA — Four Cybersecurity Essentials for Businesses"

[3]: https://www.verizon.com/business/resources/reports/dbir/ "Verizon — 2026 Data Breach Investigations Report"

[4]: https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/regulamentacoes-da-anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022 "ANPD — Resolução CD/ANPD nº 2/2022"

[5]: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte "ANPD — Guia de Segurança para Agentes de Pequeno Porte"

[6]: https://www.gov.br/pf/pt-br/assuntos/combate-a-crimes-ciberneticos "Polícia Federal — Combate a Crimes Cibernéticos"

[7]: https://www.gov.br/anatel/pt-br/assuntos/dicas-contra-fraudes/dicas-de-seguranca-contra-fraudes "Anatel — Dicas de Segurança contra Fraudes e Golpes"

## Atualização da varredura — 17 de agosto de 2026

A orientação da CISA para pequenas empresas reforça oportunidades de produto que não exigem coleta de credenciais: plano de resposta a incidentes, exercícios de mesa, verificação de MFA, priorização de vulnerabilidades conhecidas, backups testados, remoção de privilégios administrativos e criptografia de dispositivos [8]. A página de segurança para pequenas e médias empresas também destaca logging, backups alinhados ao objetivo de recuperação, criptografia, continuidade operacional e exercícios periódicos do plano de resposta [9]. A área de resposta a incidentes da CISA recomenda planos executáveis, compartilhamento de informações e preparação antes do incidente [10].

Esses achados fortalecem três novas hipóteses para a KingsTech: **KT-IR Drill**, um simulador de exercícios de mesa; **KT-Recovery Readiness**, um checklist de backup, restauração e continuidade; e **KT-Access Review**, uma revisão de MFA, privilégios e contas administrativas. As três podem começar como ferramentas educativas e de evidência manual, sem conexão a contas externas, sem alteração automática de permissões e sem promessa de certificação.

| Nova hipótese | Primeiro módulo gratuito | Evolução futura controlada |
| --- | --- | --- |
| KT-IR Drill | Cenários de phishing, ransomware e indisponibilidade com roteiro de decisões | Histórico de exercícios e relatórios internos aprovados |
| KT-Recovery Readiness | Checklist de backup, teste de restauração e objetivo de recuperação | Integração somente leitura com inventário autorizado |
| KT-Access Review | Inventário manual de MFA, administradores e contas críticas | Conectores autorizados e relatórios privados, sem bloqueio automático |

[8]: https://www.cisa.gov/cyber-guidance-small-businesses "CISA — Cyber Guidance for Small Businesses"

[9]: https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business "CISA — Secure Your Business"

[10]: https://www.cisa.gov/topics/cyber-threats-and-response/incident-response "CISA — Incident Response"
