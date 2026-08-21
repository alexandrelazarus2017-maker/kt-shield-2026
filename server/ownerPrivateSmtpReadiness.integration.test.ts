import { describe, expect, it } from "vitest";
import nodemailer from "nodemailer";

describe("prontidão de entrega SMTP do proprietário", () => {
  it("expõe somente o estado configurado pelo endpoint público, sem retornar o segredo", async () => {
    const response = await fetch("http://127.0.0.1:3000/api/trpc/ownerPrivate.deliveryReadiness?input=%7B%22json%22%3Anull%7D");
    expect(response.ok).toBe(true);
    const body = await response.text();
    expect(body).toContain("configured");
    expect(body).toContain("true");
    expect(body).not.toContain(process.env.GMAIL_SMTP_APP_PASSWORD ?? "__missing__");
  });

  it.skipIf(process.env.GMAIL_SMTP_VERIFY !== "true")("valida a conexão SMTP institucional sem enviar um e-mail", async () => {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: "kingstechalexandre@gmail.com", pass: process.env.GMAIL_SMTP_APP_PASSWORD },
    });
    await expect(transport.verify()).resolves.toBe(true);
  }, 20_000);
});
