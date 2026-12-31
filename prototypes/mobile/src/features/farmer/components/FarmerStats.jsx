import { CheckCheck, Clock } from "lucide-react";
import { Link } from "react-router";

/**
 * Stitch-aligned dual-tinted fulfillment summary cards for the Farmer Dashboard.
 * Shows counts/statuses only (no out-of-scope revenue or spend analytics).
 */
export default function FarmerStats({
  pendingOrdersCount = 0,
  completedOrdersCount = 0
}) {
  return (
    <section
      aria-label="Order fulfillment summary"
      className="grid grid-cols-2 gap-2.5 items-stretch"
    >
      <Link to="/farmer/orders" className="block h-full">
        <article className="h-full bg-farmer-container border border-farmer-border rounded-2xl p-4 flex flex-col justify-between gap-4 hover:opacity-95 transition-opacity">
          <div className="flex items-center justify-between gap-2">
            <span className="w-9 h-9 rounded-full bg-farmer-accent text-white flex items-center justify-center flex-shrink-0">
              <Clock size={18} aria-hidden="true" />
            </span>
            <span className="text-[12px] font-semibold text-primary">
              Fulfillment
            </span>
          </div>
          <div className="grid gap-0.5">
            <p className="m-0 text-[22px] font-bold leading-7 text-farmer-text-deep tabular-nums">
              {pendingOrdersCount}
            </p>
            <span className="text-[13px] font-medium text-farmer-text-deep/80">
              Pending requests
            </span>
          </div>
        </article>
      </Link>

      <Link to="/farmer/orders" className="block h-full">
        <article className="h-full bg-buyer-container border border-buyer-border rounded-2xl p-4 flex flex-col justify-between gap-4 hover:opacity-95 transition-opacity">
          <div className="flex items-center justify-between gap-2">
            <span className="w-9 h-9 rounded-full bg-buyer-primary text-white flex items-center justify-center flex-shrink-0">
              <CheckCheck size={18} aria-hidden="true" />
            </span>
            <span className="text-[12px] font-semibold text-buyer-primary">
              Agreed
            </span>
          </div>
          <div className="grid gap-0.5">
            <p className="m-0 text-[22px] font-bold leading-7 text-buyer-text-deep tabular-nums">
              {completedOrdersCount}
            </p>
            <span className="text-[13px] font-medium text-on-surface-variant">
              Accepted / Closed
            </span>
          </div>
        </article>
      </Link>
    </section>
  );
}
