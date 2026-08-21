# Códigos offline do proprietário — KT-Shield 2026

## Regra de emissão

Os códigos offline somente podem ser emitidos por rota exclusiva do proprietário mediante **token de sessão reforçada válido**, fatores ativos suficientes e ausência de recuperação pendente. O token é comparado por hash e deve estar dentro do prazo. Se qualquer guarda falhar, a emissão é recusada e o bloqueio é registrado sem expor segredo, código ou token.

| Etapa | Controle aplicado | Resultado |
|---|---|---|
| Geração | São criados entre 1 e 20 códigos aleatórios de oito dígitos. | Os valores existem apenas na resposta imediata ao proprietário. |
| Persistência | Cada código recebe hash SHA-256 antes de chegar ao banco. | Nenhum código em texto claro é armazenado. |
| Rotação | Códigos ainda ativos de emissão anterior são revogados antes da nova emissão. | Apenas o conjunto novo permanece utilizável. |
| Auditoria | A emissão ou bloqueio produz evento de segurança sem segredo. | Há rastreabilidade do ato sem material de autenticação. |

## Limites preservados

Os códigos não são enviados por e-mail, não são registrados em logs e não são exibidos novamente após a resposta da emissão. A emissão não constitui aprovação editorial, alteração de integração, cobrança ou recuperação completa de conta.

O vínculo de um novo autenticador físico continua pendente de fluxo próprio de verificação. Quando esse fluxo for implementado, deverá exigir o mesmo token de sessão reforçada e preservar a manutenção de um fator alternativo ativo.
