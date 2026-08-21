# Operação multicanal recorrente — KingsTech

## Finalidade

A operação recorrente executa a política autorizada de divulgação institucional da **KingsTech** e do **KT-Shield 2026**. Em cada janela, ela prepara um pacote editorial completo, registra o histórico e publica somente nos canais já conectados e tecnicamente aptos, sem abrir novas sessões de autenticação.

## Agendamento ativo

| Campo | Configuração |
| --- | --- |
| Nome | Operação multicanal KingsTech |
| Frequência | Quatro janelas diárias: 00:00, 06:00, 12:00 e 18:00 |
| Expressão | `0 0 0,6,12,18 * * *` |
| Fuso horário | `America/Sao_Paulo` |
| Conector confirmado | Instagram da KingsTech |
| Status | Ativa |
| Modo | Reutiliza esta tarefa, preservando o contexto operacional |

## Entrega esperada em cada janela

Cada execução deve registrar na central de conteúdos o pacote, os ativos e o estado por canal. Cada pacote contém **três imagens e um vídeo curto complementar**. Legendas, texto alternativo e hashtags devem ser redigidos em português, com tom institucional e educativo.

| Situação do canal | Ação exigida |
| --- | --- |
| Conectado, com pacote completo e capacidade confirmada | Publicar e registrar a referência externa retornada pelo canal. |
| Autorizado, mas sem integração ou sessão reutilizável | Registrar como bloqueado, com o motivo técnico. |
| Sem identidade ou formato confirmados | Não tentar publicar, não abrir login e registrar a pendência. |

## Registro técnico idempotente

No início de cada janela, a tarefa agente chama o endpoint autenticado `/api/scheduled/content-window`. Ele registra uma chave única baseada na data e na janela no fuso de São Paulo e abre um pacote em `draft` com os bloqueios técnicos conhecidos; não inventa mídia nem altera estados para `published`.

Ao concluir a operação editorial, a mesma tarefa chama `/api/scheduled/content-window-report` com os ativos reais e as entregas por canal. O retorno valida três imagens, um vídeo curto em qualquer janela e a obrigatoriedade de permalink em toda entrega publicada. Repetições da mesma janela convergem para o mesmo pacote, sem criar duplicatas.

## Monitoramento de execução

A tarefa agente **Operação multicanal KingsTech** permanece ativa em `America/Sao_Paulo`, com cron nas janelas 00:00, 06:00, 12:00 e 18:00 e com o conector Instagram autorizado. A primeira execução foi registrada pela plataforma em 19 de agosto de 2026; as próximas execuções passarão a registrar o início e o resultado de cada janela pelos endpoints autenticados da central. A validação completa desse retorno continua pendente da próxima janela. Esse estado não afeta o bloqueio de cobrança, domínio ou callbacks.

## Pausa operacional

Em 19 de agosto de 2026, o responsável solicitou uma pausa temporária para discutir uma nova possibilidade. A tarefa recorrente foi pausada e o gate interno da operação foi desabilitado. Portanto, não haverá criação automática de pacotes, geração de mídia, publicação ou mudança de estado por rotina até uma autorização explícita de retomada. O histórico, a política, os ativos já registrados e os bloqueios de domínio, Meta e cobranças foram preservados.

## Limites preservados

| Controle | Estado |
| --- | --- |
| URL, preços, pagamento ou promessa comercial nas peças | Bloqueado |
| Nova sessão de login ou alteração de perfil | Bloqueado |
| Domínio, Meta, Mercado Pago, callbacks e cobranças | Bloqueado |
| Registro de pacote e histórico de canal | Permitido |
| Publicação no Instagram conectado, com pacote completo | Permitida pela autorização registrada |

> Cobranças reais continuam bloqueadas até o recebimento de evento Meta real e confirmação comercial explícita posterior.
