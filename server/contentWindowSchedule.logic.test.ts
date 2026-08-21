import { describe, expect, it } from "vitest";
import { getScheduledContentWindow } from "./db";

describe("getScheduledContentWindow", () => {
  it("maps the four operational times to São Paulo editorial slots", () => {
    expect(getScheduledContentWindow(new Date("2026-08-19T03:00:00.000Z"))).toMatchObject({ slot: "night", packageKey: "kingstech-2026-08-19-night" });
    expect(getScheduledContentWindow(new Date("2026-08-19T09:00:00.000Z"))).toMatchObject({ slot: "morning", packageKey: "kingstech-2026-08-19-morning" });
    expect(getScheduledContentWindow(new Date("2026-08-19T15:00:00.000Z"))).toMatchObject({ slot: "midday", packageKey: "kingstech-2026-08-19-midday" });
    expect(getScheduledContentWindow(new Date("2026-08-19T21:00:00.000Z"))).toMatchObject({ slot: "evening", packageKey: "kingstech-2026-08-19-evening" });
  });
});
