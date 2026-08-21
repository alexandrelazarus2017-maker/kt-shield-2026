# Pendências restantes para ativação produtiva

O projeto técnico está publicado e testado, mas a ativação comercial completa depende de entradas que não podem ser inventadas pelo código. Esta matriz evita confundir “implementado em modo seguro” com “habilitado em produção”.

| Pendência | Por que não pode ser concluída autonomamente | Estado seguro atual |
|---|---|---|
| FAQ e PAC finais | Exigem decisão e aprovação da frente comercial | Rascunhos sem efeito contratual |
| Política de privacidade definitiva | Exige confirmação do controlador, retenção e revisão profissional | Rascunho documentado |
| Banco de teste isolado | `TEST_DATABASE_URL` não está configurada | Nenhuma massa é semeada na base principal |
| URLs dos três planos | URLs oficiais já foram emitidas e validadas em leitura opt-in; não comprovam o primeiro ciclo promocional | Campos independentes configurados; o cliente mantém bloqueio explícito até existir elegibilidade promocional server-side validada |
| Checkout e webhook produtivos | Exigem eventos reais, teste reversível e autorização do provedor | Read-only; flags locais são compostas com o gate global de lançamento antes de qualquer processamento |
| Promoção de primeiro ciclo | Exige arquitetura de cobrança validada, persistência idempotente e transição comprovada | Regra documentada: 100 primeiras por R$ 50,00; da 101ª em diante desconto único de R$ 49,99 |
| Aceite persistido | Depende da adesão real e do retorno oficial do checkout | Aceite bloqueia a interface sem checkout |
| APK/AAB do KingsTech Control | Exige SDK/adb ou credencial de build externo e aparelho físico | Fonte/protótipo documentados |
| Eventos reais de aprovação/cancelamento/estorno | Exigem simulador/provedor e payloads oficiais, incluindo confirmação de pagamento recorrente autorizado | Máquina de estados coberta por testes; evento de assinatura observado permanece read-only |
| Revisão jurídica | Somente profissional habilitado pode aprovar texto comercial | Rascunhos e revisão assistida documentados; configuração de aprovação jurídica permanece desativada |

> **Identificação atual registrada:** CNPJ 67.122.880/0001-40, e-mail `kingstachalexandre@gmail.com` e Rua Vicente Gualberto, nº 23, Nogueira Machado, Itaúna - MG, CEP 35680-235. A publicação foi autorizada pelo proprietário; a conferência jurídica da identificação completa antes do checkout permanece obrigatória.

## Regra de ativação

Nenhuma dessas pendências deve ser preenchida com valor fictício. Quando os dados oficiais forem fornecidos, o ponto único em `server/launchConfig.ts` permite verificar os gates antes da ativação. Até lá, o sistema está publicado como **pré-lançamento comercial seguro**: pode apresentar o produto, captar interesse pelos canais oficiais e exibir condições transparentes, mas não deve cobrar, ativar assinaturas, enviar mensagens produtivas, operar sobre vendedores reais ou executar transferências.
