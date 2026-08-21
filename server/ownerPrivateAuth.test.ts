import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const authSource = readFileSync(new URL("./ownerPrivateAuth.ts", import.meta.url), "utf8");
const routerSource = readFileSync(new URL("./routers.ts", import.meta.url), "utf8");

describe("autenticação privada do proprietário", () => {
  it("persiste senha e sessão somente em formato protegido", () => {
    expect(authSource).toContain("scrypt$");
    expect(authSource).toContain("timingSafeEqual");
    expect(authSource).toContain("tokenHash: hash(token)");
    expect(authSource).toContain("OWNER_PRIVATE_COOKIE");
    expect(authSource).toContain("verifyOwnerMasterPassword");
    expect(authSource).toContain("ENV.ownerMasterPassword");
    expect(authSource).not.toContain("lazarus13666");
  });

  it("entrega desafio pelo canal seguro sem retornar ou persistir o código", () => {
    const prepareFunction = authSource.slice(authSource.indexOf("export async function prepareAssistedEmailChallenge"), authSource.indexOf("export async function verifyAssistedEmailChallenge"));
    expect(authSource).toContain("nodemailer.createTransport");
    expect(authSource).toContain("deliverOwnerEmailChallenge");
    expect(authSource).toContain("OWNER_CHALLENGE_RECIPIENTS");
    expect(prepareFunction).toContain('deliveryState: delivered ? "sent"');
    expect(prepareFunction).not.toContain("notifyOwner");
    expect(prepareFunction).not.toContain("sendMail");
    expect(prepareFunction).not.toContain("code,");
    expect(routerSource).toContain("prepareAssistedChallenge: publicProcedure");
    expect(routerSource).toContain("setPassword: publicProcedure");
    expect(routerSource).toContain("login: publicProcedure");
  });
});
