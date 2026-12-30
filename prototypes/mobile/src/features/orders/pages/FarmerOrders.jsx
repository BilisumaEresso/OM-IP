import { useMemo, useState } from "react";
import { DisclosureBanner, EmptyState, Tabs } from "../../../components/ui/index.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { useOrders } from "../../../hooks/useOrders.js";
import { DEMO_DISCLOSURES } from "../../../lib/constants.js";
import OrderCard from "../components/OrderCard.jsx";

export default function FarmerOrders() {
  const { session } = useAuth();
  const { orders } = useOrders();
  const [activeTab, setActiveTab] = useState("all");

  const myOrders = useMemo(
    () =>
      orders
        .filter((item) => item.farmerId === session?.userId)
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
        <h1 className="m-0 text-[20px] font-bold text-on-surface">Order requests</h1>
        <p className="m-0 text-[12px] text-on-surface-variant">
          Review incoming bulk buyer requests ({counts.all} total)
        </p>
      </div>

      <Tabs items={tabs} activeKey={activeTab} onChange={setActiveTab} />

      <DisclosureBanner title="Not a completed sale">
        {DEMO_DISCLOSURES.ORDER_NOT_SALE}
      </DisclosureBanner>

      {filtered.length === 0 ? (
        <EmptyState
          title="No order requests here"
          description="Incoming buyer requests matching this filter will appear here."
        />
      ) : (
        <div className="grid gap-3">
          {filtered.map((order) => (
            <OrderCard key={order.id} order={order} role="farmer" />
          ))}
        </div>
      )}
    </div>
  );
}
