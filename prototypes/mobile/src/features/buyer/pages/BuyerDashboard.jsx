import { useMemo } from "react";
import {
  ArrowRight,
  ClipboardList,
  MessageSquare,
  Search,
  ShoppingBasket,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router";
import {
  Badge,
  Button,
  Card,
  DisclosureBanner,
  EmptyState,
  PriceTypeChip,
  SectionHeader,
  StatTile,
  StatusBadge
} from "../../../components/ui/index.js";
import { messageRepository } from "../../../data/repositories/message.repository.js";
import { priceRepository } from "../../../data/repositories/price.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { useListings } from "../../../hooks/useListings.js";
import { useOrders } from "../../../hooks/useOrders.js";
import { formatDate, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";
import ListingCard from "../components/ListingCard.jsx";

const OPEN_ORDER_STATUSES = new Set(["requested", "changes_proposed", "accepted"]);

export default function BuyerDashboard() {
  const { session } = useAuth();
  const { listings } = useListings();
  const { orders } = useOrders();

  const messages = useMemo(() => messageRepository.getAll(), []);
  const prices = useMemo(() => priceRepository.getAll(), []);

  const buyerId = session?.userId;

  const data = useMemo(() => {
    const publishedListings = listings.filter(
      (item) => item.status === "available" && !item.isLocalDraft
    );
    const totalAvailableKuntal = publishedListings.reduce(
      (sum, item) => sum + (Number(item.availableQuantity) || 0),
      0
    );

    const myOrders = orders
      .filter((item) => item.buyerId === buyerId)
      .sort((a, b) => String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt)));
    const openOrders = myOrders.filter((item) => OPEN_ORDER_STATUSES.has(item.status));

    const unreadMessagesCount = messages.filter(
      (item) => item.buyerId === buyerId && item.senderId !== buyerId && !item.readStatus
    ).length;

    const recentPrices = [...prices]
      .sort((a, b) => String(b.observedOn).localeCompare(String(a.observedOn)))
      .slice(0, 3);

    return {
      publishedListings,
      featuredListings: publishedListings.slice(0, 3),
      totalAvailableKuntal,
      myOrders,
      openOrders,
      recentOrders: myOrders.slice(0, 2),
      unreadMessagesCount,
      recentPrices
    };
  }, [buyerId, listings, messages, orders, prices]);

  const firstName = session?.displayName?.split(" ")[0] || "Buyer";

  return (
    <div className="page-container grid gap-5">
      <h1 className="sr-only">Find Produce</h1>

      {/* Trust-blue Greeting Card */}
      <Card variant="buyer" className="grid gap-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="grid gap-1 min-w-0">
            <p className="m-0 text-[12px] font-semibold uppercase tracking-wide text-buyer-text-deep">
              Eligible buyer workspace
            </p>
            <h2 className="m-0 text-[21px] font-bold leading-7 text-on-surface truncate">
              Welcome, {firstName}
            </h2>
            {session?.organizationName || session?.location ? (
              <p className="m-0 text-[13px] text-on-surface-variant truncate">
                {[session.organizationName, session.location].filter(Boolean).join(" · ")}
              </p>
            ) : null}
          </div>
          <Badge tone={session?.status === "approved" ? "success" : "warning"}>
            {session?.status === "approved" ? "Approved" : "Pending"}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link to="/buyer/marketplace" className="flex-1 min-w-[140px]">
            <Button variant="primary" fullWidth>
              <Search size={18} aria-hidden="true" />
              <span>Browse produce</span>
            </Button>
          </Link>
          <Link to="/buyer/market-prices" className="flex-1 min-w-[140px]">
            <Button variant="outline" fullWidth>
              <TrendingUp size={18} aria-hidden="true" />
              <span>Market prices</span>
            </Button>
          </Link>
        </div>
      </Card>

      {/* 2x2 KPI Count Grid */}
      <section aria-label="Buyer summary metrics" className="grid grid-cols-2 gap-3">
        <StatTile
          label="Open listings"
          value={data.publishedListings.length}
          sublabel={`${data.totalAvailableKuntal} Kuntal available`}
          icon={ShoppingBasket}
          tone="buyer"
          to="/buyer/marketplace"
        />
        <StatTile
          label="My open orders"
          value={data.openOrders.length}
          sublabel="Active requests"
          icon={ClipboardList}
          tone={data.openOrders.length > 0 ? "buyer" : "neutral"}
          to="/buyer/orders"
        />
        <StatTile
          label="Unread messages"
          value={data.unreadMessagesCount}
          sublabel="Farmer replies"
          icon={MessageSquare}
          tone="neutral"
          to="/buyer/messages"
        />
        <StatTile
          label="Price records"
          value={prices.length}
          sublabel="3 distinct types"
          icon={TrendingUp}
          tone="neutral"
          to="/buyer/market-prices"
        />
      </section>

      {/* Featured Bulk Listings */}
      <section aria-label="Available bulk listings" className="grid gap-3">
        <SectionHeader
          title="Available bulk listings"
          actionLabel="Browse all"
          actionTo="/buyer/marketplace"
        />
        {data.featuredListings.length === 0 ? (
          <EmptyState
            title="No published listings yet"
            description="Check back once approved farmers publish bulk produce stock."
          />
        ) : (
          <div className="grid gap-2.5">
            {data.featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>

      {/* Recent Order Requests */}
      <section aria-label="My recent order requests" className="grid gap-3">
        <SectionHeader
          title="My recent orders"
          actionLabel="View all"
          actionTo="/buyer/orders"
        />
        {data.recentOrders.length === 0 ? (
          <EmptyState
            title="No order requests submitted"
            description="Browse available produce and submit a quantity-validated request."
          />
        ) : (
          <div className="grid gap-2.5">
            {data.recentOrders.map((order) => (
              <Link key={order.id} to={`/buyer/orders/${order.id}`} className="block">
                <Card as="article" interactive className="grid gap-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="m-0 text-[15px] font-semibold text-on-surface truncate">
                        {order.product}
                      </p>
                      <p className="m-0 text-[12px] text-on-surface-variant">
                        {order.id} · {order.farmerName}
                      </p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] pt-1 border-t border-border/70">
                    <span className="font-semibold text-on-surface tabular-nums">
                      {formatQuantity(order.requestedQuantity)}
                    </span>
                    <span className="font-semibold text-buyer-text-deep tabular-nums">
                      {formatPricePerUnit(order.agreedPriceETB ?? order.proposedPriceETB, order.unit)}
                    </span>
                  </div>
                  {order.transport?.destination ? (
                    <p className="m-0 flex items-center gap-1 text-[12px] text-on-surface-variant">
                      <span>{order.transport.pickupPoint}</span>
                      <ArrowRight size={12} aria-hidden="true" />
                      <span>{order.transport.destination}</span>
                    </p>
                  ) : null}
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Market Price Snapshot */}
      <section aria-label="Market price snapshot" className="grid gap-3">
        <SectionHeader
          title="Market price snapshot"
          actionLabel="Compare"
          actionTo="/buyer/market-prices"
        />
        <div className="grid gap-2.5">
          {data.recentPrices.map((price) => (
            <Card as="article" key={price.id} className="grid gap-1.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="m-0 text-[14px] font-semibold text-on-surface truncate">
                    {price.product}
                  </p>
                  <p className="m-0 text-[12px] text-on-surface-variant">
                    {price.marketLocation} · {formatDate(price.observedOn)}
                  </p>
                </div>
                <PriceTypeChip priceType={price.priceType} />
              </div>
              <p className="m-0 text-[15px] font-bold text-on-surface tabular-nums">
                {formatPricePerUnit(price.amountETB, price.unit)}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <DisclosureBanner title="Demo & MVP boundary">
        Showing synthetic data stored locally in this browser. Payment is settled directly between
        buyer and farmer outside OmishGo, and transport is manually coordinated.
      </DisclosureBanner>
    </div>
  );
}
