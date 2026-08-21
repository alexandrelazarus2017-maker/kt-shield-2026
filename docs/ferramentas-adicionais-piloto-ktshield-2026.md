# Ferramentas adicionais do piloto KT-Shield 2026

O piloto recebeu um conjunto de ferramentas auxiliares que ampliam a segurança sem criar autoridade financeira automática. Todas funcionam sobre dados minimizados e são reversíveis.

| Ferramenta | Finalidade | Limite operacional | Estado |
|---|---|---|---|
| Redator de dados sensíveis | Remove chaves e valores que possam conter cartão, CVV, token, senha ou credencial antes de análise e log. | Não substitui uma revisão completa de privacidade nem deve ser usado como autorização para enviar dados desnecessários. | Implementada e testada |
| Pacote de revisão humana | Reúne as duas análises, a divergência, a recomendação e as ações proibidas em uma unidade auditável. | A autoridade continua exclusivamente com operador autorizado. | Implementada e testada |
| Avaliador de frescor de fonte | Classifica alertas como recentes, em envelhecimento, antigos ou sem data conhecida. | Frescor não representa confirmação, gravidade ou previsão de fraude. | Implementada e testada |
| Proposta de regra offline | Transforma um artefato público e sinais observáveis em regra candidata para teste offline. | A proposta não altera produção e exige teste, aprovação humana, versão e rollback. | Implementada e testada |
| Comparação de analistas | Detecta divergência de risco ou recomendação entre o motor determinístico e o analista LLM. | Divergência sempre encaminha para revisão; não há “vencedor” automático. | Implementada e testada |
| Coletor tolerante a falhas | Consulta fontes públicas permitidas sem interromper todo o ciclo quando uma fonte fica indisponível. | Não executa conteúdo, não coleta credenciais e não acessa fontes restritas. | Implementada e testada |

## Ferramentas ainda necessárias para a próxima fase

A persistência de artefatos, a curadoria administrativa, os alertas preventivos, o agendamento periódico e a avaliação com dados históricos rotulados ainda não foram habilitados. Por isso, o produto não deve anunciar monitoramento contínuo nem afirmar que as três IAs já estão operando em produção.
