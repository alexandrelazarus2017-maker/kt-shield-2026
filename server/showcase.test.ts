import { describe, expect, it, vi } from "vitest";
import { getLaunchCampaignStatus, isPubliclyVisibleShowcaseListing, recordShowcaseMetric, toPublicShowcaseListing } from "./db";

 describe("KT-Shield Secure Showcase", () => {
  it("exposes only approved editorial fields to the public surface", () => {
    const listing = toPublicShowcaseListing({
      id: 7,
      tenantKey: "tenant-private",
      sellerDisplayName: "Loja participante",
      productTitle: "Bola de futebol",
      productDescription: "Produto divulgado com autorização do vendedor.",
      category: "Esportes",
      imageUrl: "https://example.com/bola.png",
      officialUrl: "https://example.com/anuncio",
      status: "published",
      consentVersion: "showcase-v1",
      consentedAt: new Date("2026-08-13T00:00:00Z"),
      approvedAt: new Date("2026-08-13T00:00:00Z"),
      startsAt: new Date("2026-08-13T00:00:00Z"),
      expiresAt: new Date("2027-08-13T00:00:00Z"),
      createdAt: new Date("2026-08-13T00:00:00Z"),
      updatedAt: new Date("2026-08-13T00:00:00Z"),
    });

    expect(listing).toMatchObject({
      id: 7,
      sellerDisplayName: "Loja participante",
      productTitle: "Bola de futebol",
      officialUrl: "https://example.com/anuncio",
    });
    expect(Object.keys(listing)).not.toEqual(expect.arrayContaining([
      "tenantKey",
      "status",
      "consentVersion",
      "consentedAt",
      "approvedAt",
    ]));
  });

  it("counts only approved launch enrollments and caps the public total", async () => {
    const fakeDb = {
      select: () => ({
        from: () => ({
          where: async () => Array.from({ length: 104 }, (_, id) => ({ id })),
        }),
      }),
    };

    await expect(getLaunchCampaignStatus("launch-100-2026", { db: fakeDb })).resolves.toEqual({
      campaignKey: "launch-100-2026",
      confirmedCount: 100,
      source: "database",
    });
  });

  it("records aggregated daily view and click increments for a public listing", async () => {
    const updates: Array<Record<string, unknown>> = [];
    const values: Array<Record<string, unknown>> = [];
    const fakeDb = {
      insert: () => ({
        values: (entry: Record<string, unknown>) => {
          values.push(entry);
          return { onDuplicateKeyUpdate: ({ set }: { set: Record<string, unknown> }) => { updates.push(set); } };
        },
      }),
    };
    const now = new Date("2026-08-13T12:00:00Z");
    const published = [{ id: 7 }];

    await expect(recordShowcaseMetric(7, "view", { db: fakeDb, published, now })).resolves.toBe(true);
    await expect(recordShowcaseMetric(7, "click", { db: fakeDb, published, now })).resolves.toBe(true);

    expect(values).toEqual([
      { listingId: 7, dayKey: "2026-08-13", viewCount: 1 },
      { listingId: 7, dayKey: "2026-08-13", clickCount: 1 },
    ]);
    expect(updates).toHaveLength(2);
    expect(updates[0]).toHaveProperty("viewCount");
    expect(updates[1]).toHaveProperty("clickCount");
  });

  it("rejects metrics for a listing that is not public", async () => {
    const insert = vi.fn();
    const fakeDb = { insert };
    await expect(recordShowcaseMetric(99, "view", { db: fakeDb, published: [], now: new Date("2026-08-13T12:00:00Z") })).resolves.toBe(false);
    expect(insert).not.toHaveBeenCalled();
  });

  it("only considers approved, consented and non-expired listings public", () => {
    const now = new Date("2026-08-13T12:00:00Z");
    const base = {
      id: 7,
      tenantKey: "tenant-private",
      sellerDisplayName: "Loja participante",
      productTitle: "Bola de futebol",
      productDescription: "Produto divulgado com autorização do vendedor.",
      category: "Esportes",
      imageUrl: null,
      officialUrl: "https://example.com/anuncio",
      status: "published" as const,
      consentVersion: "showcase-v1",
      consentedAt: now,
      approvedAt: now,
      startsAt: new Date("2026-08-13T00:00:00Z"),
      expiresAt: new Date("2026-08-14T00:00:00Z"),
      createdAt: now,
      updatedAt: now,
    };

    expect(isPubliclyVisibleShowcaseListing(base, now)).toBe(true);
    expect(isPubliclyVisibleShowcaseListing({ ...base, status: "paused" }, now)).toBe(false);
    expect(isPubliclyVisibleShowcaseListing({ ...base, status: "rejected" }, now)).toBe(false);
    expect(isPubliclyVisibleShowcaseListing({ ...base, status: "pending" }, now)).toBe(false);
    expect(isPubliclyVisibleShowcaseListing({ ...base, consentedAt: null }, now)).toBe(false);
    expect(isPubliclyVisibleShowcaseListing({ ...base, expiresAt: new Date("2026-08-12T00:00:00Z") }, now)).toBe(false);
  });
});
