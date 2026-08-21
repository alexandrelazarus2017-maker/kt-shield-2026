# Protocolo da agenda editorial em rascunho — KT-Shield 2026

## Finalidade

Cada janela editorial cria somente um **pacote interno em rascunho**. A agenda não tem autorização para publicar, comentar, enviar mensagens, abrir redes sociais, modificar perfis, alterar domínio, chamar integrações comerciais ou disparar cobranças.

## Fluxo obrigatório

| Etapa | Regra operacional | Resultado permitido |
|---|---|---|
| 1. Registro da janela | A tarefa chama o endpoint interno autenticado de janela e conserva o `packageKey` retornado. | Novo rascunho idempotente com entregas pendentes ou bloqueadas. |
| 2. Preparação | A tarefa prepara três imagens institucionais, um vídeo curto de 15 a 30 segundos, legenda em português e textos alternativos. | Ativos somente internos; nenhuma URL pública de rede social. |
| 3. Validação de ativos | O relatório só aceita quatro ativos completos, com três imagens nas posições 1, 2 e 3, um vídeo e URL interna `/manus-storage/` ou URL HTTPS da CDN Manus. | Estado `ready_for_review` apenas quando todos os arquivos reais existirem. |
| 4. Aprovação | A decisão de aprovação pertence ao proprietário no console. | Nenhuma entrega externa é criada pela agenda. |

## Estados proibidos para a agenda

A tarefa agendada não pode usar os estados `publishing`, `published` ou `partial`, nem entregas com status `published`. Ela também não pode registrar permalink. Uma tentativa desse tipo é recusada pelo callback interno.

## Conduta quando a mídia não estiver disponível

Caso falte uma imagem ou o vídeo, a tarefa não inventa arquivo, URL ou status. O pacote permanece em **draft**, com a limitação registrada, para conclusão posterior por fonte legítima e revisão humana.
