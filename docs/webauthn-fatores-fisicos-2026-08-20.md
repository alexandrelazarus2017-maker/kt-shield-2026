# Fatores físicos WebAuthn do proprietário — KT-Shield 2026

## Controle implementado

O console possui procedimentos internos para preparar desafio WebAuthn, concluir o vínculo criptograficamente e revogar um fator físico. O servidor fixa o RP ID e a origem HTTPS a partir da configuração pública do projeto; não aceita uma origem enviada pelo navegador.

| Operação | Guarda exigida | Persistência | Resultado quando a guarda falha |
|---|---|---|---|
| Preparar vínculo | Identidade proprietária, recuperação sem bloqueio, dois fatores ativos e sessão reforçada comprovada por fator físico. | Desafio efêmero de cinco minutos, sem segredo de autenticador. | Bloqueio auditável. |
| Concluir vínculo | Mesmo token de sessão reforçada e desafio não consumido, dentro da validade. | Apenas ID de credencial, chave pública, contador e estado ativo. | Nenhum fator é vinculado. |
| Revogar dispositivo ou chave | Sessão reforçada e outro fator físico ativo. | Estado revogado e evento auditável. | Revogação recusada para evitar perda do último autenticador físico. |

## Limites preservados

Nenhum dispositivo, chave física, segredo, resposta de autenticação ou e-mail foi registrado nesta implementação. O fluxo só pode avançar quando o proprietário estiver autenticado e iniciar a cerimônia no próprio autenticador. Aprovação editorial, integrações e cobranças continuam com seus próprios bloqueios e não são liberadas pela existência desta rota.
