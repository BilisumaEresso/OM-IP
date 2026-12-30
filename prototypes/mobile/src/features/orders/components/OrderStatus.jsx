import { StatusBadge } from "../../../components/ui/index.js";

const STATUS_EXPLANATION = {
  requested: "Order request sent — not a completed sale until the farmer responds and terms are agreed.",
  changes_proposed: "Updated terms proposed — waiting for the other party to review and confirm.",
  accepted: "Terms agreed — arrange direct payment and manual transport outside OmishGo.",
  rejected: "Declined by the farmer.",
  withdrawn: "Withdrawn by the buyer.",
  closed: "Handover closed — payment and transport were arranged directly between parties."
};

/**
 * Displays an order status badge with a plain-language BR-09 explanation.
 */
export default function OrderStatus({ status, showDescription = false }) {
  return (
    <div className="grid gap-1">
      <div>
        <StatusBadge status={status} />
      </div>
      {showDescription && STATUS_EXPLANATION[status] ? (
        <p className="m-0 text-[12px] text-on-surface-variant leading-4">
          {STATUS_EXPLANATION[status]}
        </p>
      ) : null}
    </div>
  );
}
