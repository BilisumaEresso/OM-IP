import { describe, expect, it } from "vitest";
import { LISTING_STATUSES, ORDER_STATUSES, PRICE_TYPES, ROLES } from "../lib/constants.js";
import { formatDate, formatETB, formatPricePerUnit, formatQuantity } from "../lib/formatters.js";
import {
  assessPriceComparison,
  canTransitionOrderStatus,
  getPlatformMinimum,
  validateAccountReview,
  validateListingInput,
  validateLoginInput,
  validateOrderQuantity,
  validateOrderRequest,
  validatePriceRecord,
  validateProfileInput,
  validateRegistrationInput
} from "../lib/validators.js";

describe("formatters", () => {
  it("formats currency as amount ETB and prices per Kuntal", () => {
    expect(formatETB(11400)).toBe("11,400 ETB");
    expect(formatPricePerUnit(11400)).toBe("11,400 ETB / Kuntal");
    expect(formatETB(-1)).toBe("—");
  });

  it("formats quantities in Kuntal (100 kg)", () => {
    expect(formatQuantity(45)).toBe("45 Kuntal");
    expect(formatQuantity(45, { includeWeight: true })).toBe("45 Kuntal (100 kg)");
  });

  it("formats ISO dates consistently without timezone shift", () => {
    expect(formatDate("2026-12-15")).toBe("15 Dec 2026");
  });
});

describe("order quantity and request validation (FR-08, BR-06, BR-07, FR-15)", () => {
  it("rejects non-positive and invalid quantities", () => {
    expect(validateOrderQuantity({ requestedQuantity: 0, farmerMinimumQuantity: 5, platformMinimumQuantity: 5, availableQuantity: 20 }).valid).toBe(false);
    expect(validateOrderQuantity({ requestedQuantity: "", farmerMinimumQuantity: 5, platformMinimumQuantity: 5, availableQuantity: 20 }).valid).toBe(false);
  });

  it("enforces platform minimum independently of farmer minimum", () => {
    const result = validateOrderQuantity({
      requestedQuantity: 4,
      farmerMinimumQuantity: 3,
      platformMinimumQuantity: 5,
      availableQuantity: 20
    });
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain("platform minimum of 5 Kuntal (100 kg)");
    expect(result.effectiveMinimum).toBe(5);
  });

  it("enforces farmer minimum when higher than platform minimum", () => {
    const result = validateOrderQuantity({
      requestedQuantity: 8,
      farmerMinimumQuantity: 10,
      platformMinimumQuantity: 5,
      availableQuantity: 45
    });
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain("farmer minimum of 10 Kuntal (100 kg)");
  });

  it("rejects quantity exceeding available stock and accepts boundary values", () => {
    const over = validateOrderQuantity({
      requestedQuantity: 46,
      farmerMinimumQuantity: 10,
      platformMinimumQuantity: 5,
      availableQuantity: 45
    });
    expect(over.valid).toBe(false);
    expect(over.errors[0]).toContain("exceeds the available 45 Kuntal (100 kg)");

    const atMin = validateOrderQuantity({
      requestedQuantity: 10,
      farmerMinimumQuantity: 10,
      platformMinimumQuantity: 5,
      availableQuantity: 45
    });
    expect(atMin.valid).toBe(true);

    const atMax = validateOrderQuantity({
      requestedQuantity: 45,
      farmerMinimumQuantity: 10,
      platformMinimumQuantity: 5,
      availableQuantity: 45
    });
    expect(atMax.valid).toBe(true);
  });

  it("requires open listing and manual transport details on order requests", () => {
    const listing = {
      product: "White Teff",
      status: LISTING_STATUSES.AVAILABLE,
      availableQuantity: 45,
      farmerMinimumQuantity: 10,
      platformMinimumQuantity: getPlatformMinimum("White Teff")
    };
    const invalid = validateOrderRequest({
      listing,
      requestedQuantity: 15,
      pickupPoint: "",
      destination: "Adama Market",
      preferredDate: ""
    });
    expect(invalid.valid).toBe(false);
    expect(invalid.fieldErrors.pickupPoint).toBeTruthy();
    expect(invalid.fieldErrors.preferredDate).toBeTruthy();

    const valid = validateOrderRequest({
      listing,
      requestedQuantity: 15,
      pickupPoint: "Meki, East Shewa",
      destination: "Adama Market",
      preferredDate: "2026-12-20"
    });
    expect(valid.valid).toBe(true);
  });
});

describe("listing, order transitions, price provenance, and account review", () => {
  it("validates farmer listing minimum against available quantity", () => {
    const bad = validateListingInput({
      product: "White Teff",
      availableQuantity: 10,
      askingPriceETB: 11400,
      farmerMinimumQuantity: 12,
      location: "Meki, East Shewa"
    });
    expect(bad.valid).toBe(false);
    expect(bad.fieldErrors.farmerMinimumQuantity).toContain("exceed available quantity");
  });

  it("enforces order state machine transitions by role", () => {
    expect(canTransitionOrderStatus(ORDER_STATUSES.REQUESTED, ORDER_STATUSES.ACCEPTED, ROLES.FARMER)).toBe(true);
    expect(canTransitionOrderStatus(ORDER_STATUSES.REQUESTED, ORDER_STATUSES.ACCEPTED, ROLES.BUYER)).toBe(false);
    expect(canTransitionOrderStatus(ORDER_STATUSES.REQUESTED, ORDER_STATUSES.WITHDRAWN, ROLES.BUYER)).toBe(true);
    expect(canTransitionOrderStatus(ORDER_STATUSES.CLOSED, ORDER_STATUSES.ACCEPTED, ROLES.FARMER)).toBe(false);
  });

  it("preserves distinct price types and flags insufficient comparison data", () => {
    const badPrice = validatePriceRecord({
      product: "White Teff",
      amountETB: 11200,
      priceType: "merged_average",
      source: "",
      observedOn: "2026-12-14",
      marketLocation: "Adama"
    });
    expect(badPrice.valid).toBe(false);
    expect(badPrice.fieldErrors.priceType).toBeTruthy();
    expect(badPrice.fieldErrors.source).toBeTruthy();

    const singleRecordComparison = assessPriceComparison(
      [{ product: "Maize", priceType: PRICE_TYPES.ASKING, marketLocation: "Meki" }],
      "Maize"
    );
    expect(singleRecordComparison.hasSufficientData).toBe(false);
    expect(singleRecordComparison.reason).toContain("Not enough data");

    const multiTypeComparison = assessPriceComparison(
      [
        { product: "White Teff", priceType: PRICE_TYPES.MARKET_OBSERVED, marketLocation: "Adama" },
        { product: "White Teff", priceType: PRICE_TYPES.ASKING, marketLocation: "Meki" }
      ],
      "White Teff"
    );
    expect(multiTypeComparison.hasSufficientData).toBe(true);
    expect(multiTypeComparison.byType[PRICE_TYPES.MARKET_OBSERVED]).toHaveLength(1);
    expect(multiTypeComparison.byType[PRICE_TYPES.ASKING]).toHaveLength(1);
  });

  it("requires a reason when rejecting an applicant account", () => {
    expect(validateAccountReview({ decision: "rejected", note: "" }).valid).toBe(false);
    expect(validateAccountReview({ decision: "rejected", note: "Missing bulk buyer evidence" }).valid).toBe(true);
    expect(validateAccountReview({ decision: "approved", note: "" }).valid).toBe(true);
  });

  it("validates registration, login, and profile inputs without admin self-assignment", () => {
    const adminAttempt = validateRegistrationInput({
      fullName: "Test User",
      demoHandle: "DEMO-ADM-99",
      location: "Meki, East Shewa",
      role: ROLES.ADMIN,
      password: "password123"
    });
    expect(adminAttempt.valid).toBe(false);
    expect(adminAttempt.fieldErrors.role).toBeTruthy();

    const buyerMissingOrg = validateRegistrationInput({
      fullName: "Test Buyer",
      demoHandle: "DEMO-BUY-99",
      location: "Adama",
      role: ROLES.BUYER,
      organizationName: "",
      password: "password123"
    });
    expect(buyerMissingOrg.valid).toBe(false);
    expect(buyerMissingOrg.fieldErrors.organizationName).toBeTruthy();

    const validFarmer = validateRegistrationInput({
      fullName: "Lemma Bekele",
      demoHandle: "DEMO-FRM-99",
      location: "Meki, East Shewa",
      role: ROLES.FARMER,
      password: "password123"
    });
    expect(validFarmer.valid).toBe(true);

    expect(validateLoginInput({ demoHandle: "", password: "" }).valid).toBe(false);
    expect(validateLoginInput({ demoHandle: "DEMO-FRM-01", password: "demo-passcode" }).valid).toBe(true);
    expect(validateProfileInput({ displayName: "A", location: "", role: ROLES.BUYER, organizationName: "" }).valid).toBe(false);
  });
});
