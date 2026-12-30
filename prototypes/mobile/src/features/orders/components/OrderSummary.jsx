import { Calendar, MapPin, Truck } from "lucide-react";
import { Card } from "../../../components/ui/index.js";
import { formatDate, formatETB, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";
import OrderStatus from "./OrderStatus.jsx";

/**
 * Full summary of an order request including price breakdown and manual transport details.
 */
export default function OrderSummary({ order, role = "buyer" }) {
  const activePrice = order.agreedPriceETB ?? order.proposedPriceETB ?? order.askingPriceETB;
  const totalValue = Number(order.requestedQuantity || 0) * Number(activePrice || 0);
  const accentClass = role === "farmer" ? "text-farmer-text-deep" : "text-buyer-text-deep";

  return (
    <div className="grid gap-3">
      <Card as="section" variant={role === "farmer" ? "farmer" : "buyer"} className="grid gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 grid gap-0.5">
            <h2 className="m-0 text-[20px] font-bold text-on-surface">{order.product}</h2>
            <p className="m-0 text-[12px] text-on-surface-variant">
              {order.id} · Updated {formatDate(order.updatedAt || order.createdAt)}
            </p>
          </div>
        </div>

        <OrderStatus status={order.status} showDescription />

        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-border/70 text-[13px]">
          <div className="grid gap-0.5">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">Quantity</span>
            <strong className="text-on-surface tabular-nums">
              {formatQuantity(order.requestedQuantity, { includeWeight: true })}
            </strong>
          </div>
          <div className="grid gap-0.5 text-right">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">
              {order.agreedPriceETB ? "Agreed price" : "Proposed price"}
            </span>
            <strong className={`tabular-nums ${accentClass}`}>
              {formatPricePerUnit(activePrice, order.unit)}
            </strong>
          </div>
          <div className="grid gap-0.5">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">Farmer</span>
            <span className="text-on-surface font-medium">{order.farmerName}</span>
          </div>
          <div className="grid gap-0.5 text-right">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">Buyer</span>
            <span className="text-on-surface font-medium">{order.buyerName}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/70 text-[14px]">
          <span className="text-on-surface-variant">Estimated produce total</span>
          <strong className="text-[16px] text-on-surface tabular-nums">
            {formatETB(totalValue)}
          </strong>
        </div>
      </Card>

      <Card as="section" className="grid gap-2.5">
        <div className="flex items-center gap-2">
          <Truck size={17} aria-hidden="true" className={accentClass} />
          <h3 className="m-0 text-[15px] font-bold text-on-surface">
            Manual transport details
          </h3>
        </div>
        <div className="grid gap-2 text-[13px]">
          <p className="m-0 flex items-center gap-2 text-on-surface">
            <MapPin size={14} aria-hidden="true" className="text-on-surface-variant flex-shrink-0" />
            <span>
              <strong>Pickup:</strong> {order.transport?.pickupPoint || "Not specified"}
            </span>
          </p>
          <p className="m-0 flex items-center gap-2 text-on-surface">
            <MapPin size={14} aria-hidden="true" className="text-on-surface-variant flex-shrink-0" />
            <span>
              <strong>Destination:</strong> {order.transport?.destination || "Not specified"}
            </span>
          </p>
          <p className="m-0 flex items-center gap-2 text-on-surface">
            <Calendar size={14} aria-hidden="true" className="text-on-surface-variant flex-shrink-0" />
            <span>
              <strong>Preferred date:</strong> {formatDate(order.transport?.preferredDate)}
            </span>
          </p>
          {order.transport?.notes ? (
            <p className="m-0 rounded-xl bg-surface-container/70 px-3 py-2 text-[12px] text-on-surface-variant">
              {order.transport.notes}
            </p>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
