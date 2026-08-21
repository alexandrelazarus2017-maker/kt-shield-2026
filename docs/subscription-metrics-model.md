# Modelo de assinaturas e métricas — KT-Shield 2026

## Escopo atual

O modelo atual registra somente adesões vinculadas ao lançamento e não cria clientes fictícios. A tabela `launch_enrollments` mantém o identificador externo único do provedor, campanha, plano, estado de pagamento, preço do primeiro ciclo, preço recorrente, versão contratual, aceite e datas de aprovação/matrícula.

## Estados

`pending` representa pagamento ainda não confirmado; `approved` representa o estado que permite ativação; `rejected`, `refunded` e `cancelled` não devem manter o serviço ativo. `enrolledAt` só é preenchido quando o primeiro pagamento é aprovado e serve como referência para a data de renovação mensal.

## Planos

Os slugs internos aceitos pelo contrato compartilhado são Standard, Professional e Advanced; o slug `Advanced` é exibido comercialmente como **Advantage**. Cada adesão deve guardar separadamente o preço do primeiro ciclo e o preço recorrente. A promoção de lançamento de R$ 50,00 é exclusiva para os 100 primeiros cadastros efetivados e aprovados; após o limite, aplicam-se os preços normais definidos no checkout. Este documento não substitui a confirmação dos URLs no provedor nem a revisão jurídica.

## Métricas administrativas

A consulta administrativa agrega apenas adesões aprovadas, agrupando por plano e por mês de `approvedAt`. Usuários sem autorização administrativa não recebem o resumo. Se o banco estiver vazio ou indisponível, a interface deve permanecer conservadora e não exibir números simulados.

## Limitações pendentes

O modelo ainda depende do webhook oficial do Mercado Pago para refletir pagamentos reais, recorrências, estornos e cancelamentos. A contagem pública das 100 vagas, a ativação e a cobrança recorrente não devem ser consideradas produtivas até que a conta oficial, os eventos, a assinatura do webhook e os testes reversíveis sejam validados.
