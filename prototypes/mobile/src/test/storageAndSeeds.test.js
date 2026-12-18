import { beforeEach, describe, expect, it } from "vitest";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { listingRepository } from "../data/repositories/listing.repository.js";
import { listings } from "../data/seed/listings.js";
import { orders } from "../data/seed/orders.js";
import { prices } from "../data/seed/prices.js";
import { users } from "../data/seed/users.js";
import { PRICE_TYPES, UNIT } from "../lib/constants.js";
import { resetDemoData } from "../lib/resetDemoData.js";

describe("synthetic seed data and local repository persistence", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("initializes seed data once and resets cleanly", () => {
    initializeDemoData();
    const initialCount = listingRepository.getAll().length;
    expect(initialCount).toBe(listings.length);

    listingRepository.create({
      farmerId: "demo-farmer-01",
      product: "Tomato",
      availableQuantity: 10,
      askingPriceETB: 4000,
      unit: UNIT,
      status: "available"
    });
    expect(listingRepository.getAll().length).toBe(initialCount + 1);

    resetDemoData();
    expect(listingRepository.getAll().length).toBe(initialCount);
  });

  it("uses standardized Kuntal units, distinct price types, and synthetic non-PII accounts", () => {
    for (const item of [...listings, ...orders, ...prices]) {
      expect(item.unit).toBe(UNIT);
      expect(item.isDemo).toBe(true);
    }

    const priceTypes = new Set(prices.map((p) => p.priceType));
    expect(priceTypes.has(PRICE_TYPES.MARKET_OBSERVED)).toBe(true);
    expect(priceTypes.has(PRICE_TYPES.ASKING)).toBe(true);
    expect(priceTypes.has(PRICE_TYPES.COMPLETED_ORDER)).toBe(true);

    for (const user of users) {
      expect(user.isDemo).toBe(true);
      expect(user.email).toBeUndefined();
      expect(user.phone).toBeUndefined();
    }
  });
});
