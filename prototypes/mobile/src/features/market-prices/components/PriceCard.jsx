import { Calendar, Info, MapPin } from "lucide-react";
import { Card, PriceTypeChip } from "../../../components/ui/index.js";
import { formatDate, formatPricePerUnit } from "../../../lib/formatters.js";

/**
 * Displays a single market price record preserving full provenance (BR-13, BR-14).
 */
export default function PriceCard({ record }) {
  return (
    <Card as="article" className="grid gap-2">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
            {record.product}
          </h3>
          <p className="m-0 text-[18px] font-bold text-on-surface tabular-nums">
            {formatPricePerUnit(record.amountETB, record.unit)}
          </p>
        </div>
        <PriceTypeChip priceType={record.priceType} />
      </div>

      <div className="grid gap-1 pt-2 border-t border-border/70 text-[12px] text-on-surface-variant">
        <p className="m-0 flex items-center gap-1.5">
          <MapPin size={13} aria-hidden="true" className="flex-shrink-0" />
          <span>{record.marketLocation || "Location unavailable"}</span>
        </p>
        <p className="m-0 flex items-center gap-1.5">
          <Calendar size={13} aria-hidden="true" className="flex-shrink-0" />
          <span>{formatDate(record.observedOn)}</span>
        </p>
        <p className="m-0 flex items-center gap-1.5">
          <Info size={13} aria-hidden="true" className="flex-shrink-0" />
          <span>{record.source || "Source unavailable"}</span>
        </p>
      </div>
    </Card>
  );
}
