# Requisitos de aprovação jurídica formal — KT-Shield 2026

> Este documento é um controle operacional do projeto. Não é parecer jurídico e não substitui a análise de advogado ou advogada habilitado(a).

## Finalidade

O gate `KT_SHIELD_LEGAL_REVIEW_APPROVED` somente poderá ser considerado apto quando existir uma manifestação profissional identificável sobre a versão concreta do contrato, da política de privacidade, da oferta comercial e do fluxo de cobrança. Pesquisa de jurisprudência, resposta de IA, triagem de Defensoria, orientação universitária ou mensagem de fórum não satisfazem esse requisito por si sós.

## Evidência mínima a arquivar

| Item | Requisito de controle | Estado |
|---|---|---|
| Profissional | Nome completo, número da OAB e seccional; verificar a identidade no Cadastro Nacional dos Advogados ou ConfirmADV | Pendente |
| Escopo | Contrato de adesão, política de privacidade, oferta, fidelidade de 12 meses, promoção, cancelamento, arrependimento, cobrança recorrente e limites de responsabilidade | Pendente |
| Versão | Identificador ou hash dos documentos efetivamente revisados, com data da revisão | Pendente |
| Conclusão | Classificação por item: aprovado, aprovado com ajustes ou não aprovado | Pendente |
| Condições | Lista de ajustes obrigatórios e confirmação de que foram implementados | Pendente |
| Assinatura | E-mail profissional, documento assinado ou manifestação inequívoca vinculada ao profissional identificado | Pendente |
| Gate | Registro interno do responsável pela ativação, data, justificativa e versão aprovada | Pendente |

## Escopo recomendado para a solicitação

A revisão deve tratar da aplicabilidade do Código de Defesa do Consumidor ao público-alvo, das informações de comércio eletrônico, da fidelidade mínima de 12 meses, do benefício que justifica a fidelização, da promoção das 100 primeiras adesões, do desconto posterior de R$ 49,99, do direito de arrependimento, da cobrança recorrente, do cancelamento, da inadimplência, da política de privacidade, dos papéis da LGPD, da retenção de evidências, dos limites de responsabilidade e da comunicação de riscos do serviço antifraude.

## Regra de segurança

Enquanto a evidência não existir e os ajustes obrigatórios não forem implementados, o projeto deve manter o checkout automático e a ativação financeira desabilitados. Nenhuma pessoa deve ser representada como tendo emitido aprovação jurídica apenas porque um documento foi preparado ou porque uma fonte oficial foi pesquisada.

## Referências de verificação

- [Cadastro Nacional dos Advogados — OAB](https://cna.oab.org.br/)
- [ConfirmADV — OAB](https://confirmadv.oab.org.br/)
- [Provimento OAB nº 166/2015](https://www.oab.org.br/util/print?numero=166%2F2015&print=Legislacao&origem=Provimentos)
- [Dossiê de jurisprudência e contrato](./jurisprudence-contract-review-dossier.md)
- [Modelo de encaminhamento ao advogado](./modelo-email-encaminhamento-advogado-ktshield-2026.md)
