import { useMemo } from "react";
import { ArrowRight, MapPin, Plus, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import {
  Badge,
  Button,
  Card,
  DisclosureBanner,
  EmptyState,
  PriceTypeChip,
  SectionHeader,
  StatusBadge
} from "../../../components/ui/index.js";
import { messageRepository } from "../../../data/repositories/message.repository.js";
import { priceRepository } from "../../../data/repositories/price.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { useListings } from "../../../hooks/useListings.js";
import { useOrders } from "../../../hooks/useOrders.js";
import { formatDate, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";
import FarmerStats from "../components/FarmerStats.jsx";

const OPEN_ORDER_STATUSES = new Set(["requested", "changes_proposed"]);

export default function FarmerDashboard() {
  const { session } = useAuth();
  const { listings } = useListings();
  const { orders } = useOrders();

  const messages = useMemo(() => messageRepository.getAll(), []);
  const prices = useMemo(() => priceRepository.getAll(), []);

  const farmerId = session?.userId;

  const dashboardData = useMemo(() => {
    const myListings = listings.filter((item) => item.farmerId === farmerId);
    const activeListings = myListings.filter((item) => item.status === "available" && !item.isLocalDraft);
    const draftListings = myListings.filter((item) => item.status === "draft" || item.isLocalDraft);
    const totalAvailableKuntal = activeListings.reduce(
      (sum, item) => sum + (Number(item.availableQuantity) || 0),
      0
    );

    const myOrders = orders
      .filter((item) => item.farmerId === farmerId)
      .sort((a, b) => String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt)));
    const pendingOrders = myOrders.filter((item) => OPEN_ORDER_STATUSES.has(item.status));

    const unreadMessagesCount = messages.filter(
      (item) => item.farmerId === farmerId && item.senderId !== farmerId && !item.readStatus
    ).length;

    const recentPrices = [...prices]
      .sort((a, b) => String(b.observedOn).localeCompare(String(a.observedOn)))
      .slice(0, 3);

    return {
      myListings,
      activeListings,
      draftListings,
      totalAvailableKuntal,
      pendingOrders,
      recentOrders: myOrders.slice(0, 3),
      recentListings: myListings.slice(0, 3),
      unreadMessagesCount,
      recentPrices
    };
  }, [farmerId, listings, messages, orders, prices]);

  const firstName = session?.displayName?.split(" ")[0] || "Farmer";

  return (
    <div className="page-container grid gap-5">
      <h1 className="sr-only">Farmer Dashboard</h1>

      {/* Greeting & Primary Action Card */}
      <Card variant="farmer" className="grid gap-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="grid gap-1 min-w-0">
            <p className="m-0 text-[12px] font-semibold uppercase tracking-wide text-farmer-text-deep">
              Farmer workspace
            </p>
            <h2 className="m-0 text-[21px] font-bold leading-7 text-on-surface truncate">
              Welcome, {firstName}
            </h2>
            {session?.location ? (
              <p className="m-0 flex items-center gap-1 text-[13px] text-on-surface-variant">
                <MapPin size={14} aria-hidden="true" className="flex-shrink-0" />
                <span>{session.location}</span>
              </p>
            ) : null}
          </div>
          <Badge tone={session?.status === "approved" ? "success" : "warning"}>
            {session?.status === "approved" ? "Approved" : "Pending"}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link to="/farmer/listings/new" className="flex-1 min-w-[140px]">
            <Button variant="primary" fullWidth>
              <Plus size={18} aria-hidden="true" />
              <span>New listing</span>
            </Button>
          </Link>
          <Link to="/farmer/market-prices" className="flex-1 min-w-[140px]">
            <Button variant="outline" fullWidth>
              <TrendingUp size={18} aria-hidden="true" />
              <span>Market prices</span>
            </Button>
          </Link>
        </div>
      </Card>

      {/* 2x2 KPI Count Grid */}
      <FarmerStats
        activeListingsCount={dashboardData.activeListings.length}
        totalAvailableKuntal={dashboardData.totalAvailableKuntal}
        pendingOrdersCount={dashboardData.pendingOrders.length}
        unreadMessagesCount={dashboardData.unreadMessagesCount}
        draftListingsCount={dashboardData.draftListings.length}
      />

      {/* Recent Order Requests */}
      <section aria-label="Recent order requests" className="grid gap-3">
        <SectionHeader
          title="Recent order requests"
          actionLabel="View all"
          actionTo="/farmer/orders"
        />
        {dashboardData.recentOrders.length === 0 ? (
          <EmptyState
            title="No order requests yet"
            description="When eligible buyers submit bulk requests for your listings, they will appear here for review."
          />
        ) : (
          <div className="grid gap-2.5">
            {dashboardData.recentOrders.map((order) => (
              <Link key={order.id} to={`/farmer/orders/${order.id}`} className="block">
                <Card as="article" interactive className="grid gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="m-0 text-[15px] font-semibold text-on-surface truncate">
                        {order.product}
                      </p>
                      <p className="m-0 text-[12px] text-on-surface-variant">
                        {order.id} · {order.buyerName}
                      </p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] pt-1 border-t border-border/70">
                    <span className="font-semibold text-on-surface tabular-nums">
                      {formatQuantity(order.requestedQuantity)}
                    </span>
                    <span className="font-semibold text-farmer-text-deep tabular-nums">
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
            <p className="m-0 text-[12px] text-on-surface-variant">
              An order request is not a completed sale until terms are agreed directly.
            </p>
          </div>
        )}
      </section>

      {/* Listings Snapshot */}
      <section aria-label="Your produce listings" className="grid gap-3">
        <SectionHeader
          title="Your listings"
          actionLabel="Manage"
          actionTo="/farmer/listings"
        />
        {dashboardData.recentListings.length === 0 ? (
          <EmptyState
            title="No listings created"
            description="Create your first bulk produce listing to start receiving buyer requests."
            action={
              <Link to="/farmer/listings/new">
                <Button variant="primary">Create listing</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid gap-2.5">
            {dashboardData.recentListings.map((listing) => (
              <Link key={listing.id} to={`/farmer/listings/${listing.id}/edit`} className="block">
                <Card as="article" interactive className="grid gap-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="m-0 text-[15px] font-semibold text-on-surface truncate">
                        {listing.product}
                      </p>
                      <p className="m-0 text-[12px] text-on-surface-variant">
                        {listing.grade} · {listing.location}
                      </p>
                    </div>
                    <StatusBadge status={listing.isLocalDraft ? "waiting_to_sync" : listing.status} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] pt-1 border-t border-border/70">
                    <span className="text-on-surface-variant tabular-nums">
                      Stock: <strong className="text-on-surface">{formatQuantity(listing.availableQuantity)}</strong> · Min {formatQuantity(listing.farmerMinimumQuantity)}
                    </span>
                    <span className="font-semibold text-farmer-text-deep tabular-nums">
                      {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
                    </span>
                  </div>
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
          actionTo="/farmer/market-prices"
        />
        <div className="grid gap-2.5">
          {dashboardData.recentPrices.map((price) => (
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

      {/* Honest Demo & MVP Scope Disclosure */}
      <DisclosureBanner title="Demo & MVP boundary">
        Showing synthetic data stored locally in this browser. Payment is settled directly between
        Farmer and Buyer outside OmishGo, and transport is manually coordinated.
      </DisclosureBanner>
    </div>
  );
}
