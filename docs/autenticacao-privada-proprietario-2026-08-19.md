# Autenticação privada do proprietário — KT-Shield 2026

## Componentes restaurados

O console passa a aceitar a identidade proprietária por sessão Manus preexistente ou por sessão privada opaca. A senha privada recebe derivação scrypt com sal aleatório. O navegador recebe apenas token opaco em cookie HTTP-only; o banco conserva seu hash SHA-256, validade e revogação.

| Etapa | Controle | Limite de segurança |
|---|---|---|
| Definição ou recuperação de senha | Exige desafio de e-mail verificado. | A senha nunca é persistida ou devolvida em texto claro. |
| Login privado | Verifica hash de senha e emite sessão de sete dias. | A sessão pode ser revogada e expira automaticamente. |
| Desafio Gmail | Gera código de seis dígitos e armazena somente hash, expira em dez minutos e limita tentativas. | A preparação não envia e-mail, não devolve código e não acessa conta externa. |
| Console crítico | Aceita somente a identidade proprietária configurada. | Ações críticas continuam exigindo sessão reforçada independente. |

## Estado do desafio assistido

Os dois fatores de e-mail autorizados aparecem na interface: Gmail pessoal 2025 e Gmail institucional KingsTech. A interface pode preparar o desafio, mas a entrega do código permanece **desabilitada** até que o responsável determine explicitamente a etapa assistida de envio. Portanto, esta implementação não enviou mensagens, não abriu contas Gmail e não alterou nenhuma configuração externa.

> Preparar um desafio não equivale a recuperar uma conta. A senha só pode ser definida após verificação de código entregue por canal autorizado, e o vínculo de fator físico continua separado.
