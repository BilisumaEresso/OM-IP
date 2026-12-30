import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { Card } from "../../../components/ui/index.js";
import { formatDate, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";
import OrderStatus from "./OrderStatus.jsx";

/**
 * Role-aware order request card linking to /farmer/orders/:id or /buyer/orders/:id.
 */
export default function OrderCard({ order, role = "buyer" }) {
  const isFarmer = role === "farmer";
  const detailPath = isFarmer ? `/farmer/orders/${order.id}` : `/buyer/orders/${order.id}`;
  const counterpartyLabel = isFarmer ? order.buyerName : order.farmerName;
  const priceToShow = order.agreedPriceETB ?? order.proposedPriceETB ?? order.askingPriceETB;
  const priceAccent = isFarmer ? "text-farmer-text-deep" : "text-buyer-text-deep";

  return (
    <Link to={detailPath} className="block">
      <Card as="article" interactive className="grid gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 grid gap-0.5">
            <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
              {order.product}
            </h3>
            <p className="m-0 text-[12px] text-on-surface-variant">
              {order.id} · {counterpartyLabel}
            </p>
          </div>
          <OrderStatus status={order.status} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/70 text-[13px]">
          <span className="font-semibold text-on-surface tabular-nums">
            {formatQuantity(order.requestedQuantity)}
          </span>
          <span className={`font-semibold tabular-nums ${priceAccent}`}>
            {formatPricePerUnit(priceToShow, order.unit)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[12px] text-on-surface-variant">
          {order.transport?.destination ? (
            <span className="inline-flex items-center gap-1 min-w-0 truncate">
              <span className="truncate">{order.transport.pickupPoint}</span>
              <ArrowRight size={12} aria-hidden="true" className="flex-shrink-0" />
              <span className="truncate">{order.transport.destination}</span>
            </span>
          ) : (
            <span>{formatDate(order.updatedAt || order.createdAt)}</span>
          )}
          <ChevronRight size={15} aria-hidden="true" className="flex-shrink-0" />
        </div>
      </Card>
    </Link>
  );
}
