import { describe, expect, it } from "vitest";
import { getFactorRegistrationPurpose, getRelyingParty } from "./ownerWebauthn";

describe("WebAuthn do proprietário", () => {
  it("deriva RP ID de uma origem HTTPS configurada", () => {
    expect(getRelyingParty("https://kingstech-cfufadje.manus.space")).toEqual({
      origin: "https://kingstech-cfufadje.manus.space",
      rpID: "kingstech-cfufadje.manus.space",
    });
  });

  it("falha fechado para origem sem HTTPS", () => {
    expect(() => getRelyingParty("http://localhost:3000")).toThrow("HTTPS");
  });

  it("mantém propósitos de registro separados por tipo de fator", () => {
    expect(getFactorRegistrationPurpose("linked_device")).toBe("register_linked_device");
    expect(getFactorRegistrationPurpose("hardware_key")).toBe("register_hardware_key");
  });
});
