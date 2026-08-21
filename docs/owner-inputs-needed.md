# Dados necessários para a liberação comercial

Este documento separa o que já está implementado no projeto do que precisa ser confirmado pelo proprietário, pelo Mercado Pago ou por um profissional habilitado. O objetivo é evitar que uma pendência externa seja tratada como se fosse uma falha técnica.

| Item | Quem precisa confirmar | Dado ou decisão necessária | Estado |
|---|---|---|---|
| PAC e FAQ | Proprietário/frente comercial | Confirmar significado de PAC e texto final para divulgação | Pendente |
| Planos | Mercado Pago/proprietário | URLs públicas, moeda, periodicidade, política de cancelamento e modelo de cobrança inicial | Pendente |
| Promoção | Proprietário/provedor | Aplicar R$ 50,00 somente ao primeiro ciclo dos 100 primeiros pagamentos aprovados | Preparação técnica concluída; ativação pendente |
| Contrato | Advogado brasileiro | Arrependimento, cancelamento, carência de 12 meses, inadimplência, responsabilidade e eventual compensação promocional | Rascunho pendente de revisão |
| Privacidade | Proprietário/advogado | Controlador, operadores, retenção, contatos e versão final | Rascunho pendente |
| Testes | Proprietário/provedor | Payloads de aprovação, cancelamento, estorno e pagamento recorrente autorizado | Parcialmente validado; pendente confirmação específica |
| Banco | Equipe técnica | `TEST_DATABASE_URL` ou ambiente temporário isolado | Pendente |
| Android | Proprietário/equipe técnica | Dispositivo e ambiente de build para APK/AAB privado | Pendente |

## Regra de segurança

Enquanto esses dados não forem confirmados, o site pode permanecer publicado como apresentação e captação, mas não deve iniciar cobrança, criar assinatura real, consumir vaga promocional, transferir valores ou afirmar que o contrato definitivo foi aprovado.

## Retomada recomendada

A retomada mais curta é fornecer as três URLs dos planos, confirmar o texto comercial do PAC/FAQ e encaminhar o rascunho contratual para revisão jurídica. Depois disso, a equipe técnica poderá conectar o checkout, testar eventos reversíveis e somente então solicitar autorização final para ativação.

## Política de custo inicial zero

A execução deve usar somente os recursos já disponíveis no projeto e as camadas gratuitas compatíveis. Não serão contratados serviços, feitos upgrades, criadas transferências ou assumidos gastos automaticamente. Tarifas do provedor de pagamentos, quando existirem após uma venda, são custos transacionais externos e somente poderão ocorrer depois de autorização do proprietário e liberação consciente do checkout.

## Campos exatos do ponto único de lançamento

Quando as entradas oficiais estiverem disponíveis, os destinos dos planos serão informados separadamente como `MERCADO_PAGO_STANDARD_URL`, `MERCADO_PAGO_PROFESSIONAL_URL` e `MERCADO_PAGO_ADVANTAGE_URL`. A integração Mercado Livre utiliza `MERCADO_LIVRE_CLIENT_ID`, `MERCADO_LIVRE_CLIENT_SECRET` e `MERCADO_LIVRE_REDIRECT_URI`; nenhuma dessas credenciais deve ser enviada em mensagem comum ou inserida no código.

As flags de ativação são deliberadamente independentes: `MERCADO_PAGO_PROCESSING_ENABLED`, `MERCADO_LIVRE_PROCESSING_ENABLED`, `MERCADO_LIVRE_CONTROL_PLANE_APPROVED`, `META_PROCESSING_ENABLED`, `META_CONTROL_PLANE_APPROVED`, `KT_SHIELD_PROCESSING_ENABLED` e `KT_SHIELD_LEGAL_REVIEW_APPROVED`. O projeto permanece bloqueado enquanto os gates necessários não estiverem explicitamente configurados.
