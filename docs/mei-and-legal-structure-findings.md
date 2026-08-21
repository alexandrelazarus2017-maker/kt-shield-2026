# MEI e estrutura jurídica — pesquisa final

**Status:** análise informativa para planejamento. Não é parecer jurídico ou contábil; a escolha do enquadramento, CNAE, tributação e contrato deve ser confirmada por profissional habilitado antes de uso comercial.

## Conclusão executiva

O MEI não deve ser tratado automaticamente como o enquadramento da KingsTech. O Portal do Empreendedor condiciona o regime a requisitos próprios, ocupações permitidas, limite de receita, ausência de outro CNPJ em certas condições e cumprimento de obrigações periódicas.[1] [2] A lista oficial de ocupações permitidas deve ser conferida pela atividade efetivamente exercida; “serviços de TI” como descrição comercial não basta, por si só, para concluir que a atividade de software antifraude se enquadra no MEI.[3]

Para a KingsTech, a decisão prudente é manter o projeto comercialmente neutro quanto ao enquadramento até validar o CNAE e o regime com contador. O site pode exibir a identificação empresarial já confirmada, mas não deve anunciar “somos MEI”, incentivos, isenções ou tratamento tributário especial sem confirmação documental.

## Obrigações e incentivos públicos identificados

| Tema | Fonte oficial | Implicação para o projeto |
|---|---|---|
| DAS mensal e benefícios previdenciários | O Portal informa que o pagamento do DAS no vencimento e a carência são necessários para acesso aos benefícios.[1] | Não prometer benefício previdenciário no site; registrar a obrigação como assunto do titular e do contador. |
| Nota fiscal e registros | O Portal lista emissão de nota fiscal em negócios com pessoas jurídicas, relatório mensal, guarda de notas e declaração anual.[1] | O fluxo comercial deve prever emissão e armazenamento documental conforme o regime confirmado. |
| Ocupação permitida | A lista oficial vincula ocupações a CNAEs e remete ao Anexo XI da Resolução CGSN nº 140/2018.[3] | Validar CNAE real da atividade tecnológica antes de qualquer decisão sobre MEI. |
| Relação empresarial e proteção do consumidor | O STJ informa que pessoa jurídica pode ser consumidora em situações de destinação final e vulnerabilidade, mas a análise é concreta; a mera condição de microempresa não basta.[4] | O contrato deve ser transparente e não presumir que toda relação B2B estará fora do CDC. |
| Incentivos | Benefícios dependem do regime, atividade, município, estado e situação cadastral; não há incentivo universal que possa ser prometido sem enquadramento confirmado. | Não incorporar desconto tributário ou “isenção” ao preço, PAC ou publicidade. |

## Jurisprudência aplicável como orientação de redação

A pesquisa do STJ indica que a incidência do CDC em relações entre pessoas jurídicas depende da destinação final e da vulnerabilidade demonstrada no caso concreto; a classificação como microempresa, isoladamente, não resolve a questão.[4] Também destaca a importância de transparência e conhecimento prévio das cláusulas quando o contrato puder ser tratado como relação de consumo. Isso reforça a decisão do projeto de exibir preços, duração, condições promocionais, limites do serviço e ausência de garantia absoluta antes do checkout.

Essa referência não permite prever o resultado de uma disputa nem substitui análise do contrato concreto. O produto deve manter registro de versão contratual, aceite, timestamp, identidade do contratante, política de cancelamento e histórico de alterações.

## Aplicação final ao KT-Shield

A arquitetura deve continuar separando serviço técnico, cobrança e obrigações fiscais. O sistema não deve calcular imposto, escolher CNAE, declarar enquadramento ou prometer incentivo. Deve apenas disponibilizar campos administrativos para registro do regime confirmado e bloquear a publicação de textos comerciais que afirmem MEI sem aprovação do proprietário e do contador.

A matriz de ativação permanece: revisão jurídica, confirmação contábil, URLs oficiais, OAuth do vendedor, payloads reais, banco de teste isolado e autorização do proprietário. Até que esses itens existam, o projeto permanece em pré-lançamento seguro.

## Referências

[1]: https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/quero-ser-mei/direitos-e-obrigacoes "Portal do Empreendedor — Direitos e Obrigações"

[2]: https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/quero-ser-mei/o-que-e-ser-um-mei/verifique-se-voce-atende-as-condicoes-para-ser-um-mei-1 "Portal do Empreendedor — Condições para ser MEI"

[3]: https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/quero-ser-mei/atividades-permitidas "Portal do Empreendedor — Ocupações Permitidas"

[4]: https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2024/08092024-consumidor-pessoa-juridica-quando-as-empresas-podem-ter-a-protecao-do-cdc.aspx "STJ — Consumidor pessoa jurídica: quando as empresas podem ter a proteção do CDC?"
