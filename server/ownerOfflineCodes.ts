import { randomInt } from "node:crypto";

export function formatOfflineRecoveryCode(value: number) {
  const digits = String(value).padStart(8, "0");
  return `${digits.slice(0, 4)}-${digits.slice(4, 8)}`;
}

/** Generates one-time offline codes without persisting or logging their plaintext values. */
export function generateOfflineRecoveryCodes(count = 10, next = () => randomInt(0, 100_000_000)) {
  if (!Number.isInteger(count) || count < 1 || count > 20) throw new Error("Offline recovery code count must be between 1 and 20");
  const codes = new Set<string>();
  let attempts = 0;
  while (codes.size < count) {
    if (++attempts > count * 20) throw new Error("Unable to generate unique offline recovery codes");
    codes.add(formatOfflineRecoveryCode(next()));
  }
  return Array.from(codes);
}
