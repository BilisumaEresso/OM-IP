import { ChevronRight, MapPin } from "lucide-react";
import { Link } from "react-router";
import { Card, StatusBadge } from "../../../components/ui/index.js";
import { formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";

/**
 * Buyer-facing bulk produce listing card linking to /buyer/listings/:listingId.
 */
export default function ListingCard({ listing }) {
  const effectiveMin = Math.max(
    Number(listing.farmerMinimumQuantity) || 1,
    Number(listing.platformMinimumQuantity) || 1
  );

  return (
    <Link to={`/buyer/listings/${listing.id}`} className="block">
      <Card as="article" interactive className="grid gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 grid gap-0.5">
            <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
              {listing.product}
            </h3>
            <p className="m-0 flex flex-wrap items-center gap-1.5 text-[12px] text-on-surface-variant">
              <span>{listing.grade || "Standard"}</span>
              <span>·</span>
              <span>{listing.farmerName}</span>
            </p>
          </div>
          <StatusBadge status={listing.status} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/70">
          <div className="grid gap-0.5">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">
              Asking price
            </span>
            <strong className="text-[15px] text-buyer-text-deep tabular-nums">
              {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
            </strong>
          </div>
          <div className="grid gap-0.5 text-right">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">
              Available
            </span>
            <strong className="text-[14px] text-on-surface tabular-nums">
              {formatQuantity(listing.availableQuantity)}
            </strong>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[12px] text-on-surface-variant">
          <span className="inline-flex items-center gap-1 min-w-0 truncate">
            <MapPin size={13} aria-hidden="true" className="flex-shrink-0" />
            <span className="truncate">{listing.location}</span>
          </span>
          <span className="inline-flex items-center gap-1 flex-shrink-0 font-medium text-buyer-text-deep">
            <span>Min {effectiveMin} Kuntal</span>
            <ChevronRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Card>
    </Link>
  );
}
