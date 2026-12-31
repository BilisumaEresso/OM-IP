import { Card, DisclosureBanner, PriceTypeChip } from "../../../components/ui/index.js";
import { PRICE_TYPES } from "../../../lib/constants.js";
import { formatDate, formatPricePerUnit } from "../../../lib/formatters.js";
import { assessPriceComparison } from "../../../lib/validators.js";

const ORDERED_TYPES = [
  PRICE_TYPES.MARKET_OBSERVED,
  PRICE_TYPES.ASKING,
  PRICE_TYPES.COMPLETED_ORDER
];

/**
 * Basic side-by-side price comparison keeping price types strictly separate (BR-13, FR-14, NFR-11).
 * Never averages across price types and explicitly flags insufficient data.
 */
export default function PriceComparison({ records = [], product, location = "" }) {
  const assessment = assessPriceComparison(records, product, location);

  return (
    <Card as="section" className="grid gap-3" aria-label={`Price comparison for ${product}`}>
      <div className="grid gap-0.5">
        <h2 className="m-0 text-[16px] font-bold text-on-surface">
          Compare: {product}
        </h2>
        <p className="m-0 text-[12px] text-on-surface-variant">
          {assessment.totalRecords} record{assessment.totalRecords === 1 ? "" : "s"} · price types are never combined
        </p>
      </div>

      {!assessment.hasSufficientData ? (
        <DisclosureBanner title="Insufficient comparison data">
          {assessment.reason}
        </DisclosureBanner>
      ) : (
        <div className="grid gap-2">
          {ORDERED_TYPES.map((type) => {
            const list = assessment.byType[type] ?? [];
            const latest = list.length > 0
              ? [...list].sort((a, b) => String(b.observedOn).localeCompare(String(a.observedOn)))[0]
              : null;
            return (
              <div
                key={type}
                className="flex items-center justify-between gap-2 rounded-xl bg-surface-container/60 border border-border px-3 py-2.5"
              >
                <div className="grid gap-1 min-w-0">
                  <PriceTypeChip priceType={type} />
                  {latest ? (
                    <span className="text-[11px] text-on-surface-variant truncate">
                      {latest.marketLocation} · {formatDate(latest.observedOn)}
                    </span>
                  ) : (
                    <span className="text-[11px] text-on-surface-variant">No record available</span>
                  )}
                </div>
                <strong className="text-[14px] text-on-surface tabular-nums flex-shrink-0">
                  {latest ? formatPricePerUnit(latest.amountETB, latest.unit) : "—"}
                </strong>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
