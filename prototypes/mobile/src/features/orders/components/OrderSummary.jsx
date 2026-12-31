import { Info } from "lucide-react";
import { PriceTypeChip, StatusBadge } from "../../../components/ui/index.js";
import { DEMO_DISCLOSURES, PRICE_TYPES } from "../../../lib/constants.js";
import { formatDate, formatETB, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";

/**
 * Stitch-aligned summary of an order request including price breakdown and manual transport details.
 */
export default function OrderSummary({ order, role = "buyer" }) {
  const isFarmer = role === "farmer";
  const activePrice = order.agreedPriceETB ?? order.proposedPriceETB ?? order.askingPriceETB;
  const totalValue = Number(order.requestedQuantity || 0) * Number(activePrice || 0);
  const priceType = order.agreedPriceETB ? PRICE_TYPES.COMPLETED_ORDER : PRICE_TYPES.LISTING_ASKING;
  const accentText = isFarmer ? "text-primary" : "text-buyer-primary";
  const titleText = isFarmer ? "text-on-surface" : "text-buyer-text-deep";

  return (
    <div className="grid gap-3.5">
      {/* Top Order ID & Status Row (Stitch Farmer / Buyer Order Details) */}
      <div className="flex items-center justify-between gap-2">
        <span className={`text-[16px] font-semibold truncate ${titleText}`}>
          Order #{order.id}
        </span>
        <StatusBadge status={order.status} />
      </div>

      {/* Product & Price Card (Stitch exact layout) */}
      <section className="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 grid gap-0.5">
            <h2 className={`m-0 text-[18px] font-semibold leading-6 ${titleText}`}>
              {order.product}
            </h2>
            <p className="m-0 text-[13px] text-on-surface-variant tabular-nums">
              Requested quantity: {formatQuantity(order.requestedQuantity)}
            </p>
          </div>
          <PriceTypeChip priceType={priceType} />
        </div>

        <p className={`m-0 text-[18px] font-semibold tabular-nums ${accentText}`}>
          {formatPricePerUnit(activePrice, order.unit)}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-border/70 text-[13px]">
          <span className="text-on-surface-variant">Estimated produce total</span>
          <strong className="text-[15px] text-on-surface tabular-nums">
            {formatETB(totalValue)}
          </strong>
        </div>
      </section>

      {/* Party & Manual Transport Details Card (Stitch exact layout) */}
      <section className="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-2.5">
        <h3 className="m-0 text-[16px] font-semibold text-on-surface">
          {isFarmer ? "Buyer & transport details" : "Manual transport details"}
        </h3>

        <div className="flex flex-col gap-1.5 text-[13px]">
          <div className="flex justify-between gap-3">
            <span className="text-on-surface-variant">{isFarmer ? "Buyer" : "Farmer"}</span>
            <span className="font-semibold text-on-surface text-right">
              {isFarmer ? order.buyerName : order.farmerName}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-on-surface-variant">
              {isFarmer ? "Pickup location" : "Pickup"}
            </span>
            <span className="text-on-surface text-right">
              {order.transport?.pickupPoint || "Not specified"}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-on-surface-variant">Destination</span>
            <span className="text-on-surface text-right">
              {order.transport?.destination || "Not specified"}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-on-surface-variant">Preferred date</span>
            <span className="text-on-surface text-right">
              {formatDate(order.transport?.preferredDate)}
            </span>
          </div>
        </div>

        {order.transport?.notes ? (
          <div className="pt-2 border-t border-border/60 grid gap-0.5">
            <span className="text-[12px] font-semibold text-on-surface-variant">
              {isFarmer ? "Buyer notes" : "Order notes"}
            </span>
            <p className="m-0 text-[13px] text-on-surface leading-5">
              {order.transport.notes}
            </p>
          </div>
        ) : null}
      </section>

      {/* Direct Payment & Boundary Notice (Stitch exact muted strip) */}
      <section className="rounded-xl bg-surface-dim border border-border p-3.5 flex items-start gap-2.5">
        <Info size={18} className={`${accentText} flex-shrink-0 mt-0.5`} aria-hidden="true" />
        <div className="grid gap-0.5 text-[13px] text-on-surface-variant leading-5">
          {!isFarmer ? (
            <span className="text-on-surface">{DEMO_DISCLOSURES.BUYER_SERVICE_FEE}</span>
          ) : null}
          <span>{DEMO_DISCLOSURES.DIRECT_PAYMENT}</span>
        </div>
      </section>
    </div>
  );
}
