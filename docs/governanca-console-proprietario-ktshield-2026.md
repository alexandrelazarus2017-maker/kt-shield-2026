# Governança do console do proprietário — KT-Shield 2026

## Finalidade e escopo

Este documento fixa as regras para o **console exclusivo do proprietário** do KT-Shield 2026. O console é destinado à governança das integrações, à consulta operacional, à revisão de incidentes e à aprovação humana de pacotes editoriais. Ele não é um canal público, não é o aplicativo de alertas do cliente e não concede à divulgação editorial acesso a sinais técnicos, dados de clientes, segredos de detecção ou credenciais de terceiros.

> Nenhum fluxo de recuperação autoriza automaticamente publicação, cobrança, alteração de credencial, mudança de callback ou ação financeira enquanto o estado da conta estiver em recuperação.

## Identidade e cinco fatores de recuperação

O proprietário deverá cadastrar **dois autenticadores criptográficos** durante a ativação normal — preferencialmente uma credencial de dispositivo vinculada e uma chave física FIDO/WebAuthn — e manter as cinco rotas abaixo. WebAuthn usa credenciais de chave pública vinculadas ao domínio da aplicação, com consentimento do usuário no autenticador.[1]

| Fator | Função permitida | Regra de independência |
|---|---|---|
| Dispositivo vinculado | Entrada normal e aprovação assistida | Credencial de chave pública; dispositivo revogado perde a capacidade de aprovar. |
| Chave física | Entrada forte, vinculação de novo dispositivo e recuperação | Devem existir uma chave de uso e uma reserva guardada separadamente; não se registra a chave privada no servidor. |
| Códigos offline | Recuperação de contingência | Códigos únicos, exibidos uma única vez ao proprietário, guardados offline e persistidos somente como hashes. |
| E-mail pessoal | Iniciar e confirmar uma recuperação | Deve ser independente do e-mail institucional e não ter recuperação cruzada automática com ele. |
| E-mail KingsTech | Iniciar e confirmar uma recuperação | Deve ter credenciais próprias e proteção multifator própria; não concede recuperação sozinho. |

As duas contas de e-mail ampliam a disponibilidade, mas **não equivalem a duas chaves mestras**. Elas são canais de confirmação fora de banda; nenhuma delas, isoladamente, pode liberar acesso administrativo. A referência técnica adotada para o console é autenticação em nível equivalente a AAL2, que exige prova de dois fatores distintos e recomenda alternativa resistente a phishing.[2]

## Política de recuperação e troca de aparelho

| Cenário | Evidência mínima | Resultado |
|---|---|---|
| Troca planejada, com dispositivo anterior disponível | Dispositivo vinculado + chave física ou código offline | Novo dispositivo é vinculado; o anterior continua ativo até revogação explícita. |
| Perda do celular, com chave física disponível | Chave física + confirmação de um e-mail | Novo dispositivo pode ser vinculado; ações críticas continuam bloqueadas por período de segurança auditável. |
| Perda do celular e da chave física | Código offline + confirmações dos dois e-mails | Abre recuperação com espera de segurança, trilha de auditoria e bloqueio de ações críticas. |
| Perda de todos os fatores técnicos | Nenhum mecanismo automático | Conta permanece bloqueada; exige processo extraordinário de identidade e redefinição completa dos autenticadores. |

O sistema não enviará senhas permanentes por e-mail, não usará perguntas antigas de conhecimento pessoal e não aceitará um único código de e-mail como recuperação completa. E-mails recebem apenas notificações e desafios de duração curta, vinculados ao pedido de recuperação. O pedido expirado, repetido ou divergente deve falhar fechado.

## Proteções durante recuperação

Todo pedido gera um evento auditável com data, fator usado, resultado e identificador pseudonimizado do dispositivo; não se registram segredos, códigos em claro, chaves privadas ou conteúdo de e-mail. Enquanto houver recuperação pendente, o console entra em **bloqueio de recuperação**. Nesse estado, são proibidas publicação de conteúdo, ativação de pagamentos, alteração de integrações, mudança de callbacks, exportação de dados e alteração dos próprios fatores.

Após a confirmação necessária, o novo aparelho entra como **pendente**. A liberação exige término da espera de segurança definida para o risco do pedido e uma nova autenticação forte. A revogação de dispositivo é imediata quando iniciada em uma sessão forte já válida; em recuperação, ela depende da conclusão do fluxo e é registrada como ação sensível.

## Aprovação editorial e limites de automação

Pacotes preparados pela futura quarta execução editorial devem chegar apenas como rascunhos para a fila do proprietário. A aprovação exige sessão do proprietário e autenticação reforçada; uma aprovação tem validade curta, escopo de um pacote e de seus canais declarados, e não pode ser reutilizada. Recusa, expiração, alteração de ativos, legenda ou canais invalida a aprovação. A rotina editorial permanece suspensa até que esse mecanismo seja implementado, testado e autorizado.

## Limites operacionais vigentes

As permissões concedidas são registradas no projeto de forma auditável. Elas não autorizam contornar CAPTCHA, autenticação, controles de acesso ou verificações de terceiros. Alternativas para bloqueios devem ser legítimas, documentadas e compatíveis com os limites de cada provedor. A rotina multicanal permanece pausada, a janela das 06h00 foi pulada e cobranças reais continuam bloqueadas até evento Meta real e confirmação comercial explícita.

## Referências

[1]: https://www.w3.org/TR/webauthn-3/ "W3C — Web Authentication: An API for accessing Public Key Credentials, Level 3"
[2]: https://pages.nist.gov/800-63-4/sp800-63b.html "NIST SP 800-63B — Digital Identity Guidelines: Authentication and Authenticator Management"
