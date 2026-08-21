# Auditoria de consistência de preços — 16/08/2026

A matriz comercial confirmada pelo proprietário usa **Standard R$ 149,99**, **Professional R$ 199,99** e **Advantage R$ 249,99** nos ciclos recorrentes. O primeiro ciclo das 100 primeiras adesões aprovadas é R$ 50,00; a partir da 101ª adesão, o desconto único de R$ 49,99 produz primeiro ciclo de R$ 100,00, R$ 150,00 ou R$ 200,00, conforme o plano.

Foi localizada uma referência histórica a **R$ 149,90** em `docs/validacao-produtiva-mercado-pago-2026-08-15.md` e em um teste live de URLs de planos. Esses registros não serão sobrescritos: são evidências históricas de uma configuração anterior do provedor e não representam a matriz comercial confirmada em 16/08/2026.

A aplicação atual já possui contrato compartilhado e testes com `recurringPriceCents: 14999`. Nenhuma URL de plano foi substituída e nenhuma cobrança foi criada. Antes de qualquer checkout produtivo, os três valores devem ser conferidos novamente no painel do provedor e na versão jurídica final.
