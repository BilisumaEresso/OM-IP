export const UNIT = "Kuntal";
export const UNIT_LABEL = "Kuntal (100 kg)";

export const ROLES = {
  FARMER: "farmer",
  BUYER: "buyer",
  ADMIN: "administrator"
};

export const ROLE_LABELS = {
  [ROLES.FARMER]: "Farmer",
  [ROLES.BUYER]: "Eligible Buyer",
  [ROLES.ADMIN]: "Administrator"
};

export const ACCOUNT_STATUSES = {
  PENDING: "pending_approval",
  APPROVED: "approved",
  REJECTED: "rejected"
};

export const ACCOUNT_STATUS_LABELS = {
  [ACCOUNT_STATUSES.PENDING]: "Pending approval",
  [ACCOUNT_STATUSES.APPROVED]: "Approved",
  [ACCOUNT_STATUSES.REJECTED]: "Rejected"
};

export const LISTING_STATUSES = {
  AVAILABLE: "available",
  DRAFT: "draft",
  CLOSED: "closed",
  FLAGGED: "flagged"
};

export const LISTING_STATUS_LABELS = {
  [LISTING_STATUSES.AVAILABLE]: "Available",
  [LISTING_STATUSES.DRAFT]: "Draft, not yet published",
  [LISTING_STATUSES.CLOSED]: "Closed",
  [LISTING_STATUSES.FLAGGED]: "Flagged for review"
};

export const ORDER_STATUSES = {
  REQUESTED: "requested",
  ACCEPTED: "accepted",
  CHANGES_PROPOSED: "changes_proposed",
  REJECTED: "rejected",
  WITHDRAWN: "withdrawn",
  CLOSED: "closed"
};

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUSES.REQUESTED]: "Requested",
  [ORDER_STATUSES.ACCEPTED]: "Accepted",
  [ORDER_STATUSES.CHANGES_PROPOSED]: "Changes proposed",
  [ORDER_STATUSES.REJECTED]: "Rejected",
  [ORDER_STATUSES.WITHDRAWN]: "Withdrawn",
  [ORDER_STATUSES.CLOSED]: "Closed"
};

export const PRICE_TYPES = {
  MARKET_OBSERVED: "market_observed",
  ASKING: "asking",
  COMPLETED_ORDER: "completed_order"
};

export const PRICE_TYPE_LABELS = {
  [PRICE_TYPES.MARKET_OBSERVED]: "Market-observed",
  [PRICE_TYPES.ASKING]: "Listing (asking)",
  [PRICE_TYPES.COMPLETED_ORDER]: "Completed order"
};

export const CROPS = [
  "White Teff",
  "Red Teff",
  "Red Onion",
  "Maize",
  "Haricot Bean",
  "Tomato",
  "Cabbage",
  "Chickpea"
];

export const LOCATIONS = [
  "Meki, East Shewa",
  "Ziway, East Shewa",
  "Adama",
  "Bishoftu, East Shewa",
  "Addis Ababa",
  "Hawassa",
  "Bale Robe"
];

/**
 * Synthetic demo platform minimum quantities in Kuntal (100 kg).
 * Authoritative product-specific minimums remain TBD per docs/project/scope.md.
 */
export const DEFAULT_PLATFORM_MINIMUM_KUNTAL = 3;

export const PLATFORM_MIN_BY_PRODUCT = {
  "White Teff": 5,
  "Red Teff": 5,
  "Red Onion": 5,
  Maize: 5,
  "Haricot Bean": 5,
  Chickpea: 5,
  Tomato: 3,
  Cabbage: 3
};

export const DEMO_DISCLOSURES = {
  DEMO_MODE: "Demo mode: synthetic local data only. Changes stay in this browser.",
  DIRECT_PAYMENT: "Payment is arranged and settled directly between farmer and buyer outside OmishGo.",
  MANUAL_TRANSPORT: "Transport is coordinated manually by the parties using agreed pickup and destination details.",
  BUYER_SERVICE_FEE: "Service fee: to be confirmed (farmers use OmishGo free).",
  OFFLINE_DRAFT: "Draft, not yet published — local drafts publish only after online confirmation.",
  ORDER_NOT_SALE: "An order request is not a completed sale until the farmer responds and both parties agree on terms."
};
