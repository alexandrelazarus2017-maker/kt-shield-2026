# Validação visual — console do proprietário

## Escopo verificado

Em 19 de agosto de 2026, a rota `/control-plane/content-hub` foi verificada em visualização desktop. A interface exibe a identificação **Console do proprietário**, a fila de aprovação editorial, a mensagem de operação suspensa e a nova área de recuperação com referência explícita aos cinco fatores.

## Resultado

| Item | Resultado | Observação |
|---|---|---|
| Identidade do console | Aprovado | A tela identifica a área como exclusiva do proprietário. |
| Fila editorial | Aprovado | O texto informa que aprovação não publica e que a rotina permanece suspensa. |
| Recuperação multifator | Aprovado estruturalmente | A seção informa que não foram cadastrados fatores automaticamente. |
| Dados de fila e recuperação | Dependente de sessão | A prévia local não carrega a sessão proprietária e, por isso, mostra carregamento enquanto as consultas protegidas retornam sem credencial. |

Essa limitação da prévia confirma que o acesso não foi afrouxado para visualização não autenticada. A validação funcional dos dados reais deve ocorrer na sessão do proprietário, após a vinculação manual dos fatores.
