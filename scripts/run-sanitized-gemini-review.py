import os
from pathlib import Path

from google import genai


PROMPT = """Você é um revisor independente de governança técnica. Avalie apenas a ordem de trabalho abaixo. Não proponha publicação, cobrança, alteração de domínio, acesso a contas, coleta de dados de clientes ou flexibilização de controles.

Contexto sanitizado:
1. O lançamento comercial permanece bloqueado até validações técnicas e confirmação humana explícita.
2. Existe um ciclo público de inteligência com fontes permitidas e análises A/B isoladas; ele não processa dados de clientes, cria conteúdo ou toma decisões automáticas.
3. O Teste de Stress possui relatório verificável e contrato de evidência autorizada, mas ainda depende de uma fonte de ambiente de teste autorizada para validar um retorno real em até duas horas.
4. O webhook de mensagens permanece bloqueado por confirmação de segurança de conta de desenvolvedor, a ser feita pelo titular.
5. O domínio pretendido não está provisionado; integrações externas não devem ser migradas antes disso.
6. Conteúdo, ativos e publicação externa estão em retenção. Nenhum pacote, entrega, URL, preço ou cobrança deve ser criado.
7. O console privado possui senha geral de contingência e sessão protegida; a entrega direta por Gmail ainda precisa de credencial SMTP válida. Não trate isso como autorização para enviar e-mail agora.

Produza JSON com as chaves: ordem_recomendada (lista de no máximo 5 itens), bloqueios_a_preservar (lista), riscos_de_sequenciamento (lista) e criterio_de_saida (lista). Seja específico e conciso. Não invente fatos nem dados externos.
"""


def main() -> None:
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY não configurada")
    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=PROMPT,
        config={"response_mime_type": "application/json"},
    )
    output_path = Path("/home/ubuntu/kingstech-site-rebuild/docs/revisao-externa-gemini-sanitizada-2026-08-20.json")
    output_path.write_text(response.text, encoding="utf-8")
    print(output_path)


if __name__ == "__main__":
    main()
