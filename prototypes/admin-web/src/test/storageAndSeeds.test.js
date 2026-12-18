import { beforeEach, describe, expect, it } from "vitest";
import { initializeDemoData } from "../data/initializeDemoData.js";
import { userRepository } from "../data/repositories/user.repository.js";
import { activities } from "../data/seed/activities.js";
import { listings } from "../data/seed/listings.js";
import { orders } from "../data/seed/orders.js";
import { prices } from "../data/seed/prices.js";
import { users } from "../data/seed/users.js";
import { ACCOUNT_STATUSES, PRICE_TYPES, UNIT } from "../lib/constants.js";
import { resetDemoData } from "../lib/resetDemoData.js";

describe("admin synthetic seed data and local persistence", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("initializes and resets synthetic admin records cleanly", () => {
    initializeDemoData();
    expect(userRepository.getAll().length).toBe(users.length);

    userRepository.update("demo-farmer-pending", { status: ACCOUNT_STATUSES.APPROVED });
    expect(userRepository.getById("demo-farmer-pending").status).toBe(ACCOUNT_STATUSES.APPROVED);

    resetDemoData();
    expect(userRepository.getById("demo-farmer-pending").status).toBe(ACCOUNT_STATUSES.PENDING);
  });

  it("keeps datasets aligned to Kuntal, distinct price types, and non-PII handles", () => {
    for (const item of [...listings, ...orders, ...prices]) {
      expect(item.unit).toBe(UNIT);
      expect(item.isDemo).toBe(true);
    }

    const priceTypes = new Set(prices.map((p) => p.priceType));
    expect(priceTypes.has(PRICE_TYPES.MARKET_OBSERVED)).toBe(true);
    expect(priceTypes.has(PRICE_TYPES.ASKING)).toBe(true);
    expect(priceTypes.has(PRICE_TYPES.COMPLETED_ORDER)).toBe(true);

    expect(activities.length).toBeGreaterThan(0);
    for (const user of users) {
      expect(user.email).toBeUndefined();
      expect(user.phone).toBeUndefined();
    }
  });
});
