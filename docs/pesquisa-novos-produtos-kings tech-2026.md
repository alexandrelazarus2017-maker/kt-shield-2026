# Pesquisa de novos produtos para a KingsTech — 2026

## Síntese executiva

A pesquisa indica uma oportunidade clara de ampliar o KT-Shield para produtos simples, modulares e orientados a pequenas empresas. As fontes consultadas convergem em fundamentos como autenticação multifator, inventário de ativos, cópias de segurança, treinamento, plano de resposta a incidentes, proteção de pagamentos, autenticação de e-mail e controle de fornecedores.[1] [2] [3] O relatório do World Economic Forum também destaca, para 2026, a aceleração do uso de IA na defesa e no ataque, o crescimento das vulnerabilidades de IA e a prioridade crescente de fraude habilitada por tecnologia e phishing.[4]

A recomendação é não iniciar uma suíte ampla de uma vez. O caminho de menor custo é lançar módulos de apoio à decisão que aproveitem a arquitetura já criada, não exijam acesso invasivo e possam funcionar com dados minimizados.

## Ideias priorizadas

| Prioridade | Produto sugerido | Problema atendido | MVP sem investimento adicional relevante | Dependências e limites |
|---|---|---|---|---|
| 1 | **KT-Mail Guard** | Falsificação de domínio, phishing e mensagens de cobrança falsas. | Checklist SPF/DKIM/DMARC, análise de cabeçalhos fornecidos pelo cliente e alertas educativos. | Não enviar e-mail, não alterar DNS e não prometer bloqueio total. |
| 2 | **KT-Backup & Recovery Check** | Pequenas empresas sem inventário ou rotina de backup verificável. | Questionário guiado, inventário manual, checklist de backup e plano de recuperação exportável. | Não copiar arquivos nem acessar contas sem consentimento explícito. |
| 3 | **KT-Incident Desk** | Falta de preparação para responder a um incidente. | Linha do tempo, contatos, evidências, tarefas, comunicação e relatório de incidente. | Apoio operacional; não substitui advogado, perito ou autoridade pública. |
| 4 | **KT-Access Review** | Excesso de permissões e ausência de MFA. | Matriz de acessos, revisão periódica, checklist MFA e recomendações por função. | Não modificar usuários, senhas ou permissões automaticamente. |
| 5 | **KT-Payment Hygiene** | Exposição operacional em fluxos de Pix, boleto e cartão. | Checklist de segregação de dispositivos, confirmação de favorecido, evidências e revisão de chargeback. | Não processa pagamento, não acessa cartão e não decide fraude. |
| 6 | **KT-Supplier Radar** | Risco de fornecedores e integrações terceiras. | Registro de fornecedor, serviços usados, dados compartilhados, criticidade e perguntas de segurança. | Não atribuir nota definitiva sem evidência e não publicar acusações. |
| 7 | **KT-AI Safety Review** | Uso de ferramentas de IA sem avaliação de dados, permissões e riscos. | Questionário de uso, classificação de dados, registro de modelo, revisão humana e plano de mitigação. | Não garante segurança do fornecedor nem substitui avaliação jurídica ou técnica especializada. |
| 8 | **KT-Training Lab** | Baixa maturidade de equipes pequenas diante de phishing e engenharia social. | Microlições, quizzes, roteiro de treinamento e registro de participação. | Não criar campanhas de phishing reais sem autorização formal e ambiente isolado. |

## Ordem recomendada

O primeiro pacote deve combinar **KT-Mail Guard**, **KT-Incident Desk** e **KT-Access Review**, pois são extensões naturais do trabalho de detecção, governança e revisão humana já implementado. Depois, **KT-Payment Hygiene** pode aproveitar o fluxo de chargeback sem ampliar a autoridade financeira. **KT-AI Safety Review** deve ficar em uma segunda onda, pois exige cuidado especial com dados, fornecedores e alegações de conformidade.

## Proposta de campanha editorial

A campanha deve apresentar os produtos como ferramentas de organização, alerta e preparação, não como garantias de impedimento de fraude. O conteúdo inicial pode alternar um artigo educativo, um vídeo curto de demonstração conceitual, um checklist prático e uma chamada para o Teste de Stress. Cada peça deve indicar quando é demonstração, preservar fontes externas e evitar depoimentos ou métricas inventadas.

## Referências

[1]: https://www.ftc.gov/business-guidance/small-businesses/cybersecurity "FTC — Cybersecurity for Small Business"
[2]: https://www.fcc.gov/communications-business-opportunities/cybersecurity-small-businesses "FCC — Cybersecurity for Small Businesses"
[3]: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.50.ipd.pdf "NIST CSWP 50 — Small Business Cybersecurity: Non-Employer Firms"
[4]: https://reports.weforum.org/docs/WEF_Global_Cybersecurity_Outlook_2026.pdf "World Economic Forum — Global Cybersecurity Outlook 2026"
