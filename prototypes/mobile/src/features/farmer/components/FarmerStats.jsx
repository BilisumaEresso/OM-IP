import { ClipboardList, FileEdit, MessageSquare, Package } from "lucide-react";
import { StatTile } from "../../../components/ui/index.js";

/**
 * 2x2 KPI count grid for the Farmer Dashboard.
 * Displays counts and statuses only (no out-of-scope revenue or spend analytics).
 */
export default function FarmerStats({
  activeListingsCount = 0,
  totalAvailableKuntal = 0,
  pendingOrdersCount = 0,
  unreadMessagesCount = 0,
  draftListingsCount = 0
}) {
  return (
    <section aria-label="Farmer summary metrics" className="grid grid-cols-2 gap-3">
      <StatTile
        label="Active listings"
        value={activeListingsCount}
        sublabel={`${totalAvailableKuntal} Kuntal available`}
        icon={Package}
        tone="farmer"
        to="/farmer/listings"
      />
      <StatTile
        label="Order requests"
        value={pendingOrdersCount}
        sublabel="Pending review"
        icon={ClipboardList}
        tone={pendingOrdersCount > 0 ? "warning" : "neutral"}
        to="/farmer/orders"
      />
      <StatTile
        label="Unread messages"
        value={unreadMessagesCount}
        sublabel="Buyer inquiries"
        icon={MessageSquare}
        tone="neutral"
        to="/farmer/messages"
      />
      <StatTile
        label="Local drafts"
        value={draftListingsCount}
        sublabel="Waiting to sync"
        icon={FileEdit}
        tone={draftListingsCount > 0 ? "warning" : "neutral"}
        to="/farmer/drafts"
      />
    </section>
  );
}
