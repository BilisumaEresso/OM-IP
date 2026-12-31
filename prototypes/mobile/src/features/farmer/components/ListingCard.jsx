import { Edit3, PauseCircle, PlayCircle, Trash2, Upload } from "lucide-react";
import { Link } from "react-router";
import { Button, PriceTypeChip, StatusBadge } from "../../../components/ui/index.js";
import { PRICE_TYPES } from "../../../lib/constants.js";
import { formatDate, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";

/**
 * Stitch-aligned Farmer listing card with clear asking price chip,
 * stock/minimum summary, draft/sync warning, and CRUD actions.
 */
export default function ListingCard({
  listing,
  onPublish,
  onToggleStatus,
  onDeleteRequest
}) {
  const isDraft = listing.status === "draft" || listing.isLocalDraft;
  const isClosed = listing.status === "closed";

  return (
    <article className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-3">
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
            {listing.product}
          </h3>
          <p className="m-0 text-[13px] text-on-surface-variant">
            {listing.location} • Updated {formatDate(listing.updatedAt)}
          </p>
        </div>
        {isDraft ? (
          <StatusBadge status="waiting_to_sync" />
        ) : isClosed ? (
          <StatusBadge status="closed" />
        ) : (
          <PriceTypeChip priceType={PRICE_TYPES.ASKING} />
        )}
      </header>

      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2.5 border-t border-border-subtle">
        <span className="text-[18px] font-bold text-primary tabular-nums">
          {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
        </span>
        <span className="text-[13px] text-on-surface-variant tabular-nums">
          {formatQuantity(listing.availableQuantity)} available • Min {listing.farmerMinimumQuantity} q
        </span>
      </div>

      {isDraft ? (
        <p className="m-0 text-[12px] font-medium text-status-pending bg-status-pending-bg/70 rounded-xl px-3 py-2">
          Local draft — not yet published to buyers until synced online.
        </p>
      ) : null}

      <footer className="flex flex-wrap items-center gap-2 pt-1">
        <Link
          to={`/farmer/listings/${listing.id}/edit`}
          className="min-h-[40px] px-3.5 py-2 rounded-lg bg-surface-container text-on-surface border border-border text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 flex-1 min-w-[110px]"
        >
          <Edit3 size={14} aria-hidden="true" />
          <span>Edit listing</span>
        </Link>

        {isDraft ? (
          <Button
            variant="primary"
            className="flex-1 min-w-[100px]"
            onClick={() => onPublish?.(listing)}
          >
            <Upload size={14} aria-hidden="true" />
            <span>Publish</span>
          </Button>
        ) : (
          <Button
            variant="outline"
            className="flex-1 min-w-[90px]"
            onClick={() => onToggleStatus?.(listing)}
          >
            {isClosed ? (
              <>
                <PlayCircle size={14} aria-hidden="true" />
                <span>Reopen</span>
              </>
            ) : (
              <>
                <PauseCircle size={14} aria-hidden="true" />
                <span>Close</span>
              </>
            )}
          </Button>
        )}

        <Button
          variant="ghost"
          aria-label={`Delete ${listing.product}`}
          onClick={() => onDeleteRequest?.(listing)}
        >
          <Trash2 size={16} aria-hidden="true" className="text-error" />
        </Button>
      </footer>
    </article>
  );
}
