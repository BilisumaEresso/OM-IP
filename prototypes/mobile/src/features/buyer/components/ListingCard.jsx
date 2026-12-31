import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { PriceTypeChip } from "../../../components/ui/index.js";
import { PRICE_TYPES } from "../../../lib/constants.js";
import { formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";

/**
 * Stitch-aligned Buyer marketplace listing card linking to /buyer/listings/:listingId.
 */
export default function ListingCard({ listing }) {
  const effectiveMin = Math.max(
    Number(listing.farmerMinimumQuantity) || 1,
    Number(listing.platformMinimumQuantity) || 1
  );

  return (
    <Link
      to={`/buyer/listings/${listing.id}`}
      className="bg-surface border border-border hover:border-buyer-primary rounded-2xl p-4 shadow-sm flex flex-col gap-2.5 transition-colors"
    >
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <h3 className="m-0 text-[16px] font-semibold text-buyer-text-deep truncate">
            {listing.product}
          </h3>
          <p className="m-0 text-[13px] text-on-surface-variant truncate">
            {listing.farmerName} • {listing.location}
          </p>
        </div>
        <PriceTypeChip priceType={PRICE_TYPES.ASKING} />
      </header>

      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2.5 border-t border-border-subtle">
        <span className="text-[18px] font-bold text-buyer-primary tabular-nums">
          {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
        </span>
        <span className="text-[13px] text-on-surface-variant tabular-nums">
          {formatQuantity(listing.availableQuantity)} • Min {effectiveMin} q
        </span>
      </div>

      <footer className="flex items-center justify-between gap-2 text-[12px] text-on-surface-variant">
        <span>Service fee: to be confirmed.</span>
        <span className="inline-flex items-center gap-0.5 font-semibold text-buyer-primary flex-shrink-0">
          <span>Details</span>
          <ChevronRight size={14} aria-hidden="true" />
        </span>
      </footer>
    </Link>
  );
}
