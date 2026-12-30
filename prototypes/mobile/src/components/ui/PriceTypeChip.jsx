import Badge from "./Badge.jsx";
import { PRICE_TYPES, PRICE_TYPE_LABELS } from "../../lib/constants.js";

const PRICE_TYPE_VARIANTS = {
  [PRICE_TYPES.MARKET_OBSERVED]: "success",
  [PRICE_TYPES.ASKING]: "info",
  [PRICE_TYPES.COMPLETED_ORDER]: "neutral"
};

/**
 * Distinct badge identifying Market-observed, Listing (asking), or Completed order price records (BR-13).
 */
export default function PriceTypeChip({ priceType, className = "" }) {
  const variant = PRICE_TYPE_VARIANTS[priceType] ?? "neutral";
  const label = PRICE_TYPE_LABELS[priceType] ?? priceType ?? "Price record";

  return (
    <Badge variant={variant} className={className}>
      <span>{label}</span>
    </Badge>
  );
}
