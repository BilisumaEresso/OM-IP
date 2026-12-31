import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { formatDate, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";
import OrderStatus from "./OrderStatus.jsx";

/**
 * Stitch-aligned role-aware order request card linking to /farmer/orders/:id or /buyer/orders/:id.
 */
export default function OrderCard({ order, role = "buyer" }) {
  const isFarmer = role === "farmer";
  const detailPath = isFarmer ? `/farmer/orders/${order.id}` : `/buyer/orders/${order.id}`;
  const counterpartyLabel = isFarmer ? order.buyerName : order.farmerName;
  const priceToShow = order.agreedPriceETB ?? order.proposedPriceETB ?? order.askingPriceETB;
  const priceAccent = isFarmer ? "text-primary" : "text-buyer-primary";
  const hoverBorder = isFarmer ? "hover:border-primary" : "hover:border-buyer-primary";

  return (
    <Link
      to={detailPath}
      className={`bg-surface border border-border ${hoverBorder} rounded-2xl p-4 shadow-sm flex flex-col gap-2.5 transition-colors`}
    >
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
            {order.product}
          </h3>
          <p className="m-0 text-[13px] text-on-surface-variant">
            {order.id} • {counterpartyLabel}
          </p>
        </div>
        <OrderStatus status={order.status} />
      </header>

      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2.5 border-t border-border-subtle">
        <span className={`text-[17px] font-bold tabular-nums ${priceAccent}`}>
          {formatPricePerUnit(priceToShow, order.unit)}
        </span>
        <span className="text-[13px] font-medium text-on-surface-variant tabular-nums">
          {formatQuantity(order.requestedQuantity)}
        </span>
      </div>

      <footer className="flex items-center justify-between gap-2 text-[12px] text-on-surface-variant">
        {order.transport?.destination ? (
          <span className="inline-flex items-center gap-1 min-w-0 truncate">
            <span className="truncate">{order.transport.pickupPoint}</span>
            <ArrowRight size={12} aria-hidden="true" className="flex-shrink-0" />
            <span className="truncate">{order.transport.destination}</span>
          </span>
        ) : (
          <span>{formatDate(order.updatedAt || order.createdAt)}</span>
        )}
        <span className={`inline-flex items-center gap-0.5 font-semibold flex-shrink-0 ${priceAccent}`}>
          <span>Details</span>
          <ChevronRight size={14} aria-hidden="true" />
        </span>
      </footer>
    </Link>
  );
}
