import { Link } from "react-router";
import PageContainer from "../../../components/layout/PageContainer.jsx";
import StatCard from "../../../components/ui/StatCard.jsx";
import { useAccounts } from "../../../hooks/useAccounts.js";
import { useListings } from "../../../hooks/useListings.js";
import { useOrders } from "../../../hooks/useOrders.js";
import { ACCOUNT_STATUSES, LISTING_STATUSES } from "../../../lib/constants.js";

export default function Dashboard() {
  const { accounts } = useAccounts();
  const { listings } = useListings();
  const { orders } = useOrders();

  const pendingCount = accounts.filter((a) => a.status === ACCOUNT_STATUSES.PENDING).length;
  const activeListingCount = listings.filter((l) => l.status === LISTING_STATUSES.AVAILABLE).length;

  return (
    <PageContainer
      title="Dashboard"
      description="Foundation shell summarizing synthetic accounts, active listings, and order requests."
      breadcrumbs={[{ label: "Dashboard" }]}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          marginBottom: "20px"
        }}
      >
        <StatCard
          label="Pending accounts"
          value={pendingCount}
          badgeText="Needs review"
          badgeVariant="warning"
          tone="warning"
          action={
            <Link to="/accounts/pending" style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--color-farmer)" }}>
              Open review queue →
            </Link>
          }
        />
        <StatCard
          label="Published listings"
          value={activeListingCount}
          tone="success"
          action={
            <Link to="/listings" style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--color-farmer)" }}>
              View listings →
            </Link>
          }
        />
        <StatCard
          label="Order requests"
          value={orders.length}
          action={
            <Link to="/orders" style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--color-farmer)" }}>
              View orders →
            </Link>
          }
        />
      </div>

      <section className="ui-card">
        <strong style={{ display: "block", marginBottom: "6px", color: "var(--color-ink)" }}>
          Admin prototype foundation ready
        </strong>
        <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.5 }}>
          Design tokens, layout shell, local repositories, and domain validators are active. Full account review,
          listing moderation, read-only order tables, and market-price workflows will be built in Milestone 5.
        </p>
      </section>
    </PageContainer>
  );
}
