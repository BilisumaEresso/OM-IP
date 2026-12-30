import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Button, DisclosureBanner, EmptyState, Tabs } from "../../../components/ui/index.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { useOrders } from "../../../hooks/useOrders.js";
import { DEMO_DISCLOSURES } from "../../../lib/constants.js";
import OrderCard from "../components/OrderCard.jsx";

export default function BuyerOrders() {
  const { session } = useAuth();
  const { orders } = useOrders();
  const [activeTab, setActiveTab] = useState("all");

  const myOrders = useMemo(
    () =>
      orders
        .filter((item) => item.buyerId === session?.userId)
        .sort((a, b) => String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt))),
    [orders, session?.userId]
  );

  const counts = useMemo(() => {
    const pending = myOrders.filter((o) => o.status === "requested" || o.status === "changes_proposed").length;
    const accepted = myOrders.filter((o) => o.status === "accepted").length;
    const closed = myOrders.filter((o) => o.status === "closed" || o.status === "rejected" || o.status === "withdrawn").length;
    return { all: myOrders.length, pending, accepted, closed };
  }, [myOrders]);

  const filtered = useMemo(() => {
    if (activeTab === "pending") return myOrders.filter((o) => o.status === "requested" || o.status === "changes_proposed");
    if (activeTab === "accepted") return myOrders.filter((o) => o.status === "accepted");
    if (activeTab === "closed") return myOrders.filter((o) => o.status === "closed" || o.status === "rejected" || o.status === "withdrawn");
    return myOrders;
  }, [activeTab, myOrders]);

  const tabs = [
    { key: "all", label: "All", count: counts.all },
    { key: "pending", label: "Pending", count: counts.pending },
    { key: "accepted", label: "Accepted", count: counts.accepted },
    { key: "closed", label: "Closed", count: counts.closed }
  ];

  return (
    <div className="page-container grid gap-4">
      <div className="grid gap-1">
        <h1 className="m-0 text-[20px] font-bold text-on-surface">My orders</h1>
        <p className="m-0 text-[12px] text-on-surface-variant">
          Track submitted bulk requests and responses ({counts.all} total)
        </p>
      </div>

      <Tabs items={tabs} activeKey={activeTab} onChange={setActiveTab} />

      <DisclosureBanner title="Direct payment & transport">
        {DEMO_DISCLOSURES.DIRECT_PAYMENT} {DEMO_DISCLOSURES.MANUAL_TRANSPORT}
      </DisclosureBanner>

      {filtered.length === 0 ? (
        <EmptyState
          title="No orders in this view"
          description="Browse published listings to submit a new bulk order request."
          action={
            <Link to="/buyer/marketplace">
              <Button variant="primary">Browse produce</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-3">
          {filtered.map((order) => (
            <OrderCard key={order.id} order={order} role="buyer" />
          ))}
        </div>
      )}
    </div>
  );
}
