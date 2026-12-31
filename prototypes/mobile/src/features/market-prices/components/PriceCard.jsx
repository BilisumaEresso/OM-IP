import { PriceTypeChip } from "../../../components/ui/index.js";
import { PRICE_TYPES } from "../../../lib/constants.js";
import { formatDate, formatPricePerUnit } from "../../../lib/formatters.js";

const PRICE_COLOR_BY_TYPE = {
  [PRICE_TYPES.MARKET_OBSERVED]: "text-primary",
  [PRICE_TYPES.ASKING]: "text-buyer-primary",
  [PRICE_TYPES.COMPLETED_ORDER]: "text-on-surface"
};

/**
 * Stitch-aligned market price record card preserving distinct price types
 * and full provenance (BR-13, BR-14).
 */
export default function PriceCard({ record }) {
  const priceColor = PRICE_COLOR_BY_TYPE[record.priceType] ?? "text-on-surface";

  return (
    <article className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-2.5">
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
            {record.product}
          </h3>
          <p className="m-0 text-[13px] text-on-surface-variant">
            {record.marketLocation || "Location unavailable"} • {formatDate(record.observedOn)}
          </p>
        </div>
        <PriceTypeChip priceType={record.priceType} />
      </header>

      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2.5 border-t border-border-subtle">
        <span className={`text-[18px] font-bold tabular-nums ${priceColor}`}>
          {formatPricePerUnit(record.amountETB, record.unit)}
        </span>
        <span className="text-[12px] text-on-surface-variant">
          Source: {record.source || "Unavailable"}
        </span>
      </div>
    </article>
  );
}
