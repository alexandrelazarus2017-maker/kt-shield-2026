# Dossiê jurisprudencial e normativo para revisão jurídica — KT-Shield 2026

> **Rascunho técnico para advogado brasileiro.** Este documento organiza referências públicas e não constitui parecer jurídico, aprovação de cláusulas ou avaliação definitiva do contrato da KingsTech.

## Finalidade

O KT-Shield 2026 combina contratação digital, aceite de termos, pagamentos recorrentes, prevenção a fraude, notificações e tratamento de dados. Por isso, a revisão profissional deve avaliar não apenas a redação das cláusulas, mas também o modo como o sistema produz, protege e recupera evidências de contratação, consentimento e eventos operacionais.

## Referências jurídicas e reflexos práticos

| Tema | Fonte oficial | Síntese verificável | Reflexo no rascunho KT-Shield |
|---|---|---|---|
| Documento e assinatura eletrônica | MP nº 2.200-2/2001, art. 10, §§ 1º e 2º [1] | A ICP-Brasil atribui presunção às declarações certificadas; outros meios de autoria e integridade podem ser usados se admitidos pelas partes ou aceitos pela pessoa a quem o documento é oposto. | Manter contrato versionado, aceite explícito, registro de data/hora, plano, identificador externo, trilha de evidências e mecanismo de integridade. |
| Assinatura fora da ICP-Brasil | STJ, REsp 2.159.442 [2] | A ausência de credenciamento ICP-Brasil, isoladamente, não invalida a assinatura eletrônica; o precedente considerou acordo das partes e elementos verificáveis do método. | Não depender exclusivamente de uma frase de aceite: registrar o contexto técnico e a manifestação de vontade, preservando evidências suficientes. |
| Prova de contratação digital | STJ, REsp 2.197.156 [3] e Tema 1.061 [4] | A validade de contratação digital depende do conjunto probatório; em controvérsia sobre autenticidade, a parte que produz o documento pode ter de demonstrar sua veracidade, conforme o contexto aplicável. | Guardar evidências proporcionais e legítimas de aceite; não usar coleta excessiva de dados nem transformar o processo em identificação invasiva sem base legal. |
| Limitação de responsabilidade empresarial | STJ, REsp 1.989.291 [5] | O STJ confirmou cláusula limitativa em contexto empresarial específico, considerando circunstâncias, equilíbrio e ausência de dolo comprovado. Não é autorização genérica para excluir responsabilidade. | A cláusula de manutenção/incidentes deve ser clara, equilibrada, proporcional e não afastar direitos ou responsabilidades que a lei torne irrenunciáveis. O advogado deve avaliar o tipo concreto de relação contratual. |
| Proteção de dados e consentimento | LGPD, arts. 6º a 10 [6] | A LGPD exige finalidade, adequação, necessidade, transparência, segurança, prevenção e prestação de contas. Quando aplicável, o consentimento deve ser demonstrável, específico e revogável; o controlador tem ônus de provar sua obtenção. | Separar aceite contratual, privacidade, integrações, marketing e Secure Showcase; publicar identificação e contato do controlador, duração, finalidade, compartilhamentos e direitos do titular antes do uso comercial. |

## Pontos que o advogado deve revisar antes de uso comercial

| Bloco contratual | Pergunta de revisão | Estado técnico atual |
|---|---|---|
| Promoção de lançamento | A regra dos 100 primeiros pagamentos aprovados, R$ 50,00 no primeiro ciclo e valores posteriores está suficientemente clara, auditável e compatível com o fluxo de cobrança escolhido? | Regra pura e idempotência preparadas; checkout produtivo não ativado. |
| Fidelidade mínima de 12 meses | A redação, multas, hipóteses de rescisão, inadimplemento, arrependimento e consequências se adequam ao perfil contratante e à legislação aplicável? | Rascunho disponível; sem aprovação jurídica. |
| Aceite digital | O conjunto de registros proposto é adequado ao risco, à modalidade de contratação e à prova futura, sem excesso de coleta? | Versão, timestamp, plano e identificador externo modelados; persistência depende do checkout oficial. |
| Privacidade | Estão definidos controlador, canal de contato, base legal, prazos de retenção, compartilhamentos, direitos do titular e resposta a incidentes? | Arquitetura e rascunho existem; dados institucionais e revisão profissional pendentes. |
| Limites do serviço | As cláusulas distinguem manutenção programada, contingência, segurança e limitações técnicas sem prometer proteção absoluta ou excluir responsabilidade de forma indevida? | Linguagem equilibrada já rascunhada; requer revisão profissional. |
| Alerts e automação | As mensagens de risco são apresentadas como alerta de apoio à decisão, sem bloqueio automático, sem promessa de resultado e com responsabilidade humana definida? | Modo seguro e revisão humana documentados; integração produtiva ainda fechada. |

## Implementações técnicas que reforçam a prova e a transparência

O projeto já prevê bloqueio de checkout sem aceite, versão de contrato, identificação do plano, timestamp, referência externa da adesão, máquina de estados de pagamento, validação de assinatura de webhook, janela anti-replay e processamento inicialmente em modo somente leitura. Esses controles não substituem um parecer jurídico, mas facilitam demonstrar consistência operacional e evitam ativação manual sem evidência.

> **Recomendação de revisão:** o advogado deve revisar o texto integral do contrato e da política, decidir quais evidências digitais serão mantidas, validar a relação entre a fidelidade comercial e o regime jurídico aplicável e aprovar a redação final antes de habilitar `KT_SHIELD_LEGAL_REVIEW_APPROVED`.

## Referências

[1] [Planalto — Medida Provisória nº 2.200-2/2001](https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm)

[2] [STJ — REsp 2.159.442: ausência de credenciamento ICP-Brasil não invalida assinatura eletrônica por si só](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2024/03122024-Falta-de-credenciamento-da-entidade-certificadora-na-ICP-Brasil--por-si-so--nao-invalida-assinatura-eletronica-.aspx)

[3] [STJ — REsp 2.197.156: contratação digital e conjunto probatório](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/18032026-Terceira-Turma-valida-emprestimo-digital-com-assinatura-em-plataforma-nao-certificada-pela-ICP-Brasil.aspx)

[4] [STJ — Tema 1.061: prova de autenticidade de assinatura contestada](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/04022022-Instituicao-financeira-e-responsavel-por-provar-autenticidade-de-assinatura-em-contrato-questionado-pelo-cliente-.aspx)

[5] [STJ — REsp 1.989.291: cláusula limitativa em relação empresarial](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2024/06022024-E-valida-clausula-que-limita-responsabilidade-contratual-entre-multinacional-e-representante-brasileira.aspx)

[6] [Planalto — Lei nº 13.709/2018 (LGPD)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
