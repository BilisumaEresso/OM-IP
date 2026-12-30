import { Edit3, MapPin, PauseCircle, PlayCircle, Trash2, Upload } from "lucide-react";
import { Link } from "react-router";
import { Button, Card, StatusBadge } from "../../../components/ui/index.js";
import { formatDate, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";

/**
 * Farmer-facing listing card displaying stock, minimum order, asking price,
 * draft/sync state, and quick CRUD actions.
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
    <Card as="article" className="grid gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
            {listing.product}
          </h3>
          <p className="m-0 flex flex-wrap items-center gap-1.5 text-[12px] text-on-surface-variant">
            <span>{listing.grade || "Standard grade"}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-0.5">
              <MapPin size={12} aria-hidden="true" />
              {listing.location}
            </span>
          </p>
        </div>
        <StatusBadge status={isDraft ? "waiting_to_sync" : listing.status} />
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/70 text-[13px]">
        <div className="grid gap-0.5">
          <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">
            Asking price
          </span>
          <strong className="text-farmer-text-deep tabular-nums">
            {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
          </strong>
        </div>
        <div className="grid gap-0.5 text-right">
          <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">
            Available stock
          </span>
          <strong className="text-on-surface tabular-nums">
            {formatQuantity(listing.availableQuantity)}
          </strong>
        </div>
        <div className="grid gap-0.5">
          <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">
            Min order
          </span>
          <span className="text-on-surface tabular-nums">
            {formatQuantity(listing.farmerMinimumQuantity)}
          </span>
        </div>
        <div className="grid gap-0.5 text-right">
          <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">
            Updated
          </span>
          <span className="text-on-surface-variant">{formatDate(listing.updatedAt)}</span>
        </div>
      </div>

      {isDraft ? (
        <p className="m-0 text-[12px] text-status-pending bg-status-pending-bg/60 rounded-lg px-2.5 py-1.5">
          Local draft — not yet published to buyers until synced online.
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2 pt-1">
        <Link to={`/farmer/listings/${listing.id}/edit`} className="flex-1 min-w-[90px]">
          <Button variant="outline" fullWidth>
            <Edit3 size={15} aria-hidden="true" />
            <span>Edit</span>
          </Button>
        </Link>

        {isDraft ? (
          <Button
            variant="primary"
            className="flex-1 min-w-[100px]"
            onClick={() => onPublish?.(listing)}
          >
            <Upload size={15} aria-hidden="true" />
            <span>Publish</span>
          </Button>
        ) : (
          <Button
            variant="outline"
            className="flex-1 min-w-[100px]"
            onClick={() => onToggleStatus?.(listing)}
          >
            {isClosed ? (
              <>
                <PlayCircle size={15} aria-hidden="true" />
                <span>Reopen</span>
              </>
            ) : (
              <>
                <PauseCircle size={15} aria-hidden="true" />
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
          <Trash2 size={16} aria-hidden="true" className="text-status-rejected" />
        </Button>
      </div>
    </Card>
  );
}
