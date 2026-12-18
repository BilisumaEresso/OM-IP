import {
  DEFAULT_PLATFORM_MINIMUM_KUNTAL,
  LISTING_STATUSES,
  ORDER_STATUSES,
  PLATFORM_MIN_BY_PRODUCT,
  PRICE_TYPES,
  ROLES,
  UNIT_LABEL
} from "./constants.js";

/**
 * Returns the synthetic demo platform minimum quantity (in Kuntal) for a crop.
 */
export function getPlatformMinimum(product) {
  if (!product) return DEFAULT_PLATFORM_MINIMUM_KUNTAL;
  return PLATFORM_MIN_BY_PRODUCT[product] ?? DEFAULT_PLATFORM_MINIMUM_KUNTAL;
}

/**
 * Validates requested order quantity against platform minimum, farmer minimum, and availability (FR-08, BR-06, BR-07).
 */
export function validateOrderQuantity({
  requestedQuantity,
  farmerMinimumQuantity = 1,
  platformMinimumQuantity = DEFAULT_PLATFORM_MINIMUM_KUNTAL,
  availableQuantity = 0
}) {
  const errors = [];
  const qty = Number(requestedQuantity);
  const farmerMin = Math.max(1, Number(farmerMinimumQuantity) || 1);
  const platformMin = Math.max(1, Number(platformMinimumQuantity) || DEFAULT_PLATFORM_MINIMUM_KUNTAL);
  const available = Math.max(0, Number(availableQuantity) || 0);
  const effectiveMinimum = Math.max(farmerMin, platformMin);

  if (requestedQuantity === "" || requestedQuantity === null || requestedQuantity === undefined || !Number.isFinite(qty)) {
    return {
      valid: false,
      errors: [`Enter a valid quantity in ${UNIT_LABEL}.`],
      effectiveMinimum
    };
  }

  if (qty <= 0) {
    errors.push(`Requested quantity must be greater than 0 ${UNIT_LABEL}.`);
  }
  if (qty > 0 && qty < platformMin) {
    errors.push(`Requested quantity is below the platform minimum of ${platformMin} ${UNIT_LABEL}.`);
  }
  if (qty > 0 && qty < farmerMin) {
    errors.push(`Requested quantity is below the farmer minimum of ${farmerMin} ${UNIT_LABEL}.`);
  }
  if (qty > available) {
    errors.push(`Requested quantity exceeds the available ${available} ${UNIT_LABEL}.`);
  }

  return {
    valid: errors.length === 0,
    errors,
    effectiveMinimum
  };
}

/**
 * Validates a full buyer order request including manual transport fields (FR-08, FR-15, BR-09, BR-12).
 */
export function validateOrderRequest({
  listing,
  requestedQuantity,
  pickupPoint,
  destination,
  preferredDate
}) {
  const fieldErrors = {};

  if (!listing || listing.status !== LISTING_STATUSES.AVAILABLE) {
    fieldErrors.listing = "This listing is not currently open for order requests.";
  }

  const platformMin = listing?.platformMinimumQuantity ?? getPlatformMinimum(listing?.product);
  const qtyCheck = validateOrderQuantity({
    requestedQuantity,
    farmerMinimumQuantity: listing?.farmerMinimumQuantity ?? 1,
    platformMinimumQuantity: platformMin,
    availableQuantity: listing?.availableQuantity ?? 0
  });

  if (!qtyCheck.valid) {
    fieldErrors.requestedQuantity = qtyCheck.errors[0];
  }

  if (!String(pickupPoint ?? "").trim()) {
    fieldErrors.pickupPoint = "Pickup location is required for manual transport coordination.";
  }
  if (!String(destination ?? "").trim()) {
    fieldErrors.destination = "Destination is required for manual transport coordination.";
  }
  if (!String(preferredDate ?? "").trim()) {
    fieldErrors.preferredDate = "Preferred pickup date is required.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
    quantityErrors: qtyCheck.errors,
    effectiveMinimum: qtyCheck.effectiveMinimum
  };
}

/**
 * Validates farmer produce listing creation or editing (FR-04, FR-05, BR-05).
 */
export function validateListingInput({
  product,
  availableQuantity,
  askingPriceETB,
  farmerMinimumQuantity,
  location
}) {
  const fieldErrors = {};
  const trimmedProduct = String(product ?? "").trim();
  const trimmedLocation = String(location ?? "").trim();
  const qty = Number(availableQuantity);
  const price = Number(askingPriceETB);
  const minQty = Number(farmerMinimumQuantity);
  const platformMin = getPlatformMinimum(trimmedProduct);

  if (!trimmedProduct) {
    fieldErrors.product = "Select or enter a produce item.";
  }
  if (!trimmedLocation) {
    fieldErrors.location = "Enter the listing location.";
  }
  if (!Number.isFinite(qty) || qty <= 0) {
    fieldErrors.availableQuantity = `Available quantity must be greater than 0 ${UNIT_LABEL}.`;
  }
  if (!Number.isFinite(price) || price <= 0) {
    fieldErrors.askingPriceETB = "Asking price must be greater than 0 ETB.";
  }
  if (!Number.isFinite(minQty) || minQty <= 0) {
    fieldErrors.farmerMinimumQuantity = `Minimum order quantity must be at least 1 ${UNIT_LABEL}.`;
  } else if (Number.isFinite(qty) && qty > 0 && minQty > qty) {
    fieldErrors.farmerMinimumQuantity = "Minimum order quantity cannot exceed available quantity.";
  }

  const warning =
    Number.isFinite(minQty) && minQty > 0 && minQty < platformMin
      ? `Note: Orders for ${trimmedProduct || "this crop"} must also meet the platform minimum of ${platformMin} ${UNIT_LABEL}.`
      : null;

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
    platformMinimumQuantity: platformMin,
    warning
  };
}

const ORDER_TRANSITIONS = {
  [ORDER_STATUSES.REQUESTED]: {
    [ROLES.FARMER]: [ORDER_STATUSES.ACCEPTED, ORDER_STATUSES.CHANGES_PROPOSED, ORDER_STATUSES.REJECTED],
    [ROLES.BUYER]: [ORDER_STATUSES.WITHDRAWN]
  },
  [ORDER_STATUSES.CHANGES_PROPOSED]: {
    [ROLES.FARMER]: [ORDER_STATUSES.CHANGES_PROPOSED, ORDER_STATUSES.REJECTED],
    [ROLES.BUYER]: [ORDER_STATUSES.ACCEPTED, ORDER_STATUSES.WITHDRAWN]
  },
  [ORDER_STATUSES.ACCEPTED]: {
    [ROLES.FARMER]: [ORDER_STATUSES.CLOSED],
    [ROLES.BUYER]: [ORDER_STATUSES.CLOSED]
  }
};

/**
 * Checks whether an order state transition is permitted for the given actor role (BR-09, BR-10).
 */
export function canTransitionOrderStatus(currentStatus, nextStatus, actorRole) {
  const allowedForStatus = ORDER_TRANSITIONS[currentStatus];
  if (!allowedForStatus) return false;
  const allowedForRole = allowedForStatus[actorRole] ?? [];
  return allowedForRole.includes(nextStatus);
}

/**
 * Validates a market price record while preserving distinct price types and provenance (FR-12, FR-13, BR-13, BR-14).
 */
export function validatePriceRecord({
  product,
  amountETB,
  priceType,
  source,
  observedOn,
  marketLocation,
  unit = "Kuntal"
}) {
  const fieldErrors = {};
  const validPriceTypes = Object.values(PRICE_TYPES);

  if (!String(product ?? "").trim()) {
    fieldErrors.product = "Product is required.";
  }
  const amount = Number(amountETB);
  if (!Number.isFinite(amount) || amount <= 0) {
    fieldErrors.amountETB = "Price must be greater than 0 ETB.";
  }
  if (!validPriceTypes.includes(priceType)) {
    fieldErrors.priceType = "Price type must be Market-observed, Listing (asking), or Completed order.";
  }
  if (!String(unit ?? "").trim()) {
    fieldErrors.unit = "Measurement unit is required.";
  }
  if (!String(observedOn ?? "").trim()) {
    fieldErrors.observedOn = "Observation date is required.";
  }
  if (!String(source ?? "").trim()) {
    fieldErrors.source = "Price source is required to preserve provenance.";
  }
  if (!String(marketLocation ?? "").trim()) {
    fieldErrors.marketLocation = "Market or location is required.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors
  };
}

/**
 * Groups market-price records without merging price types and reports whether comparison data are sufficient (FR-13, FR-14, NFR-11).
 */
export function assessPriceComparison(records = [], product, location = "") {
  const normalizedProduct = String(product ?? "").trim().toLowerCase();
  const normalizedLocation = String(location ?? "").trim().toLowerCase();

  const matching = records.filter((record) => {
    const productMatches = !normalizedProduct || String(record.product ?? "").toLowerCase() === normalizedProduct;
    const locationMatches =
      !normalizedLocation || String(record.marketLocation ?? record.location ?? "").toLowerCase().includes(normalizedLocation);
    return productMatches && locationMatches;
  });

  const byType = {
    [PRICE_TYPES.MARKET_OBSERVED]: matching.filter((r) => r.priceType === PRICE_TYPES.MARKET_OBSERVED),
    [PRICE_TYPES.ASKING]: matching.filter((r) => r.priceType === PRICE_TYPES.ASKING),
    [PRICE_TYPES.COMPLETED_ORDER]: matching.filter((r) => r.priceType === PRICE_TYPES.COMPLETED_ORDER)
  };

  const distinctTypesPresent = Object.values(byType).filter((list) => list.length > 0).length;
  const hasSufficientData = matching.length >= 2 && distinctTypesPresent >= 2;

  let reason = null;
  if (matching.length === 0) {
    reason = "No price records found for the selected product and location.";
  } else if (!hasSufficientData) {
    reason = "Not enough data across distinct price types to show a reliable comparison.";
  }

  return {
    hasSufficientData,
    reason,
    totalRecords: matching.length,
    byType
  };
}

/**
 * Validates administrator account review decisions (FR-03, UC-02).
 */
export function validateAccountReview({ decision, note = "" }) {
  const fieldErrors = {};
  if (decision !== "approved" && decision !== "rejected") {
    fieldErrors.decision = "Decision must be approved or rejected.";
  }
  if (decision === "rejected" && String(note).trim().length < 5) {
    fieldErrors.note = "Provide a brief rejection reason (at least 5 characters).";
  }
  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors
  };
}

/**
 * Validates demo account registration details without allowing Administrator self-assignment (FR-01, BR-02, BR-08).
 */
export function validateRegistrationInput({
  fullName,
  demoHandle,
  location,
  role,
  organizationName = "",
  password
}) {
  const fieldErrors = {};

  if (String(fullName ?? "").trim().length < 2) {
    fieldErrors.fullName = "Enter your full name (at least 2 characters).";
  }
  if (String(demoHandle ?? "").trim().length < 4) {
    fieldErrors.demoHandle = "Enter a synthetic demo ID or phone handle (at least 4 characters).";
  }
  if (!String(location ?? "").trim()) {
    fieldErrors.location = "Enter your region and woreda.";
  }
  if (role !== ROLES.FARMER && role !== ROLES.BUYER) {
    fieldErrors.role = "Choose Farmer or Eligible Buyer.";
  }
  if (role === ROLES.BUYER && String(organizationName ?? "").trim().length < 2) {
    fieldErrors.organizationName = "Enter your cooperative, wholesale business, or institutional buyer name.";
  }
  if (String(password ?? "").length < 8) {
    fieldErrors.password = "Enter a demo password of at least 8 characters.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors
  };
}

/**
 * Validates demo login credentials (FR-01, UC-01).
 */
export function validateLoginInput({ demoHandle, password }) {
  const fieldErrors = {};

  if (!String(demoHandle ?? "").trim()) {
    fieldErrors.demoHandle = "Enter your demo ID or registered handle.";
  }
  if (!String(password ?? "").trim()) {
    fieldErrors.password = "Enter your demo password.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors
  };
}

/**
 * Validates profile update fields (FR-02, BR-08).
 */
export function validateProfileInput({
  displayName,
  location,
  role,
  organizationName = ""
}) {
  const fieldErrors = {};

  if (String(displayName ?? "").trim().length < 2) {
    fieldErrors.displayName = "Enter a display name of at least 2 characters.";
  }
  if (!String(location ?? "").trim()) {
    fieldErrors.location = "Enter your location (region and woreda).";
  }
  if (role === ROLES.BUYER && String(organizationName ?? "").trim().length < 2) {
    fieldErrors.organizationName = "Eligible Buyers must provide a business or organization name.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors
  };
}
