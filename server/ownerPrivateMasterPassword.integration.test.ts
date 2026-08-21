import { describe, expect, it } from "vitest";

const password = process.env.OWNER_MASTER_PASSWORD;
const endpoint = "http://127.0.0.1:3000/api/trpc/ownerPrivate.login";

describe.skipIf(!password)("senha geral do proprietário", () => {
  it("autentica pelo endpoint privado e cria um cookie de sessão sem revelar o segredo", async () => {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-proto": "https" },
      body: JSON.stringify({ json: { password } }),
    });
    expect(response.ok).toBe(true);
    const payload = await response.json() as { result?: { data?: { json?: { authenticated?: boolean } } } };
    expect(payload.result?.data?.json?.authenticated).toBe(true);
    const setCookie = response.headers.get("set-cookie") ?? "";
    expect(setCookie).toContain("ktshield_owner_private=");
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("Path=/");
    expect(setCookie).toContain("SameSite=None");
    expect(setCookie).toContain("Secure");
    expect(setCookie).toContain("Max-Age=");
  });
});
