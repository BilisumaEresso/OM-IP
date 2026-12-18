import { describe, expect, it } from "vitest";
import { LISTING_STATUSES, ORDER_STATUSES, PRICE_TYPES, ROLES } from "../lib/constants.js";
import { formatDate, formatETB, formatPricePerUnit, formatQuantity } from "../lib/formatters.js";
import {
  assessPriceComparison,
  canTransitionOrderStatus,
  getPlatformMinimum,
  validateAccountReview,
  validateListingInput,
  validateOrderQuantity,
  validateOrderRequest,
  validatePriceRecord
} from "../lib/validators.js";

describe("admin domain formatters and validators", () => {
  it("formats ETB currency and Kuntal units consistently", () => {
    expect(formatETB(11200)).toBe("11,200 ETB");
    expect(formatPricePerUnit(11200)).toBe("11,200 ETB / Kuntal");
    expect(formatQuantity(25, { includeWeight: true })).toBe("25 Kuntal (100 kg)");
    expect(formatDate("2026-12-14")).toBe("14 Dec 2026");
  });

  it("requires a rejection reason for account review decisions (FR-03, UC-02)", () => {
    expect(validateAccountReview({ decision: "rejected", note: "no" }).valid).toBe(false);
    expect(validateAccountReview({ decision: "rejected", note: "Incomplete cooperative evidence" }).valid).toBe(true);
    expect(validateAccountReview({ decision: "approved" }).valid).toBe(true);
  });

  it("enforces distinct market price types and provenance (FR-12, FR-13, BR-13)", () => {
    expect(
      validatePriceRecord({
        product: "White Teff",
        amountETB: 11200,
        priceType: PRICE_TYPES.MARKET_OBSERVED,
        source: "Regional Market Desk",
        observedOn: "2026-12-14",
        marketLocation: "Adama Central Market",
        unit: "Kuntal"
      }).valid
    ).toBe(true);

    expect(
      validatePriceRecord({
        product: "White Teff",
        amountETB: 0,
        priceType: "invalid",
        source: "",
        observedOn: "",
        marketLocation: ""
      }).valid
    ).toBe(false);
  });

  it("enforces quantity bounds, listing bounds, transitions, and comparison sufficiency", () => {
    expect(
      validateOrderQuantity({
        requestedQuantity: 5,
        farmerMinimumQuantity: 5,
        platformMinimumQuantity: getPlatformMinimum("White Teff"),
        availableQuantity: 20
      }).valid
    ).toBe(true);

    expect(
      validateOrderRequest({
        listing: {
          product: "Red Onion",
          status: LISTING_STATUSES.AVAILABLE,
          availableQuantity: 20,
          farmerMinimumQuantity: 10
        },
        requestedQuantity: 8,
        pickupPoint: "Meki",
        destination: "Adama",
        preferredDate: "2026-12-20"
      }).valid
    ).toBe(false);

    expect(
      validateListingInput({
        product: "Maize",
        availableQuantity: 40,
        askingPriceETB: 4100,
        farmerMinimumQuantity: 10,
        location: "Meki, East Shewa"
      }).valid
    ).toBe(true);

    expect(canTransitionOrderStatus(ORDER_STATUSES.REQUESTED, ORDER_STATUSES.ACCEPTED, ROLES.FARMER)).toBe(true);
    expect(assessPriceComparison([], "White Teff").hasSufficientData).toBe(false);
  });
});
