import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Plus,
  PlusCircle,
  Sprout,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router";
import {
  DisclosureBanner,
  EmptyState,
  StatusBadge,
  Toast
} from "../../../components/ui/index.js";
import { messageRepository } from "../../../data/repositories/message.repository.js";
import { notificationRepository } from "../../../data/repositories/notification.repository.js";
import { orderRepository } from "../../../data/repositories/order.repository.js";
import { priceRepository } from "../../../data/repositories/price.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { useListings } from "../../../hooks/useListings.js";
import { useOrders } from "../../../hooks/useOrders.js";
import {
  DEMO_DISCLOSURES,
  ORDER_STATUSES,
  PRICE_TYPES
} from "../../../lib/constants.js";
import {
  formatDate,
  formatETB,
  formatPricePerUnit,
  formatQuantity
} from "../../../lib/formatters.js";
import FarmerStats from "../components/FarmerStats.jsx";

const OPEN_ORDER_STATUSES = new Set(["requested", "changes_proposed"]);
const AGREED_ORDER_STATUSES = new Set(["accepted", "closed"]);

// Single source of truth for synthetic Farmer dashboard revenue & chart
const MONTHLY_SALES_TREND = [
  { month: "Feb", amountETB: 14000, label: "14K", height: "h-6", active: false },
  { month: "Mar", amountETB: 28000, label: "28K", height: "h-11", active: false },
  { month: "Apr", amountETB: 22000, label: "22K", height: "h-9", active: false },
  { month: "May", amountETB: 45000, label: "45K", height: "h-16", active: false },
  { month: "Jun", amountETB: 34000, label: "34K", height: "h-12", active: false },
  { month: "Jul", amountETB: 52000, label: "52K", height: "h-20", active: true }
];
const DEMO_TOTAL_REVENUE_ETB = MONTHLY_SALES_TREND.reduce((sum, m) => sum + m.amountETB, 0);

export default function FarmerDashboard() {
  const { session } = useAuth();
  const { listings } = useListings();
  const { orders, refreshOrders } = useOrders();
  const [toast, setToast] = useState("");

  const messages = useMemo(() => messageRepository.getAll(), []);
  const prices = useMemo(() => priceRepository.getAll(), []);

  const farmerId = session?.userId;

  const data = useMemo(() => {
    const myListings = listings.filter((item) => item.farmerId === farmerId);
    const activeListings = myListings.filter(
      (item) => item.status === "available" && !item.isLocalDraft
    );
    const draftListings = myListings.filter(
      (item) => item.status === "draft" || item.isLocalDraft
    );
    const totalAvailableKuntal = activeListings.reduce(
      (sum, item) => sum + (Number(item.availableQuantity) || 0),
      0
    );

    const myOrders = orders
      .filter((item) => item.farmerId === farmerId)
      .sort((a, b) =>
        String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt))
      );
    const pendingOrders = myOrders.filter((item) => OPEN_ORDER_STATUSES.has(item.status));
    const completedOrders = myOrders.filter((item) => AGREED_ORDER_STATUSES.has(item.status));
    const totalRevenueETB = completedOrders.reduce(
      (sum, item) =>
        sum +
        (Number(item.requestedQuantity) || 0) *
          (Number(item.agreedPriceETB ?? item.proposedPriceETB ?? item.askingPriceETB) || 0),
      0
    );

    const unreadMessagesCount = messages.filter(
      (item) => item.farmerId === farmerId && item.senderId !== farmerId && !item.readStatus
    ).length;

    const observedPrice =
      prices.find((p) => p.priceType === PRICE_TYPES.MARKET_OBSERVED) ?? prices[0] ?? null;

    return {
      activeListings,
      draftListings,
      totalAvailableKuntal,
      totalRevenueETB,
      pendingOrders,
      completedOrders,
      recentOrders: myOrders.slice(0, 2),
      unreadMessagesCount,
      observedPrice
    };
  }, [farmerId, listings, messages, orders, prices]);

  function handleQuickAccept(order) {
    const today = new Date().toISOString().slice(0, 10);
    orderRepository.update(order.id, {
      status: ORDER_STATUSES.ACCEPTED,
      agreedPriceETB: order.proposedPriceETB ?? order.askingPriceETB,
      updatedAt: today
    });
    notificationRepository.create({
      recipientId: order.buyerId,
      type: "order_update",
      title: "Order accepted",
      message: `${order.id} (${order.product}) terms accepted. Arrange payment and transport directly.`,
      createdAt: new Date().toISOString(),
      readStatus: false,
      relatedRecordId: order.id
    });
    refreshOrders();
    setToast(`Accepted ${order.id} (${order.product}).`);
  }

  return (
    <div className="page-container grid gap-4 pb-28">
      <h1 className="sr-only">Farmer Dashboard</h1>

      {/* 1. Solid Forest-Green Producer Operations Hero Card (Stitch exact layout) */}
      <section
        aria-label="Producer operations summary"
        className="bg-primary text-white rounded-2xl p-4 shadow-md flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-white/15 border border-white/25 inline-flex items-center gap-1.5 text-[12px] font-semibold">
            <Sprout size={14} aria-hidden="true" />
            <span>Producer Operations</span>
          </span>
          <Link
            to="/farmer/orders"
            className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-white/90 hover:text-white"
          >
            <span>Order history</span>
            <ChevronRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-1">
          <span className="text-[13px] text-emerald-100">
            Total Harvest Revenue (Demo · 6 months)
          </span>
          <p className="m-0 text-[32px] font-bold leading-10 tracking-tight tabular-nums text-white">
            {formatETB(data.totalRevenueETB > 0 ? data.totalRevenueETB : DEMO_TOTAL_REVENUE_ETB)}
          </p>
        </div>

        <div className="pt-3.5 border-t border-white/20 flex items-center justify-between gap-3">
          <div className="grid">
            <span className="text-[12px] text-emerald-100">Active stock listed</span>
            <p className="m-0 text-[16px] font-semibold tabular-nums text-white">
              {data.totalAvailableKuntal} Kuntal · {data.activeListings.length} listings
            </p>
          </div>
          <Link
            to="/farmer/listings/new"
            className="min-h-[42px] px-4 py-2 rounded-full bg-surface text-primary shadow-sm inline-flex items-center gap-1.5 text-[14px] font-semibold hover:bg-farmer-container flex-shrink-0"
          >
            <PlusCircle size={17} aria-hidden="true" />
            <span>+ List Harvest</span>
          </Link>
        </div>
      </section>

      {/* 2. Dual-Tinted Fulfillment Cards (Stitch exact layout) */}
      <FarmerStats
        pendingOrdersCount={data.pendingOrders.length}
        completedOrdersCount={data.completedOrders.length}
      />

      {/* 3. High Wholesale Demand Opportunity Card (Stitch exact 1:1) */}
      <section className="bg-status-pending-bg/40 border border-status-pending/30 rounded-2xl p-4 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-full bg-status-pending-bg text-status-pending flex items-center justify-center flex-shrink-0">
            <TrendingUp size={19} aria-hidden="true" />
          </span>
          <div className="grid gap-0.5 min-w-0">
            <h2 className="m-0 text-[16px] font-semibold text-status-pending">
              High Wholesale Demand
            </h2>
            <p className="m-0 text-[13px] text-on-surface leading-5">
              Wholesale demand for{" "}
              <strong className="text-status-pending">Red Onion</strong> is up{" "}
              <strong className="text-primary">+15%</strong> in Addis Ababa.
            </p>
          </div>
        </div>

        <div className="bg-status-pending-bg rounded-xl p-3 flex items-center justify-between gap-2">
          <div className="grid gap-0.5 min-w-0">
            <span className="text-[11px] font-semibold text-status-pending">
              Suggested Listing Price
            </span>
            <p className="m-0 text-[16px] font-bold text-on-surface tabular-nums">
              {formatPricePerUnit(4500, "Kuntal")}
            </p>
          </div>
          <Link
            to="/farmer/listings/new"
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-status-pending text-white inline-flex items-center gap-1 text-[13px] font-semibold flex-shrink-0"
          >
            <span>List Harvest Now</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 3b. Monthly Sales Trend Card (Stitch exact 1:1 — synthetic demo data) */}
      <section className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="grid gap-0.5">
            <h2 className="m-0 text-[16px] font-semibold text-on-surface">
              Monthly Sales Trend
            </h2>
            <span className="text-[12px] text-on-surface-variant">
              Revenue trajectory over past 6 months (Demo data)
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-farmer-container text-primary border border-farmer-border inline-flex items-center gap-1 text-[12px] font-semibold tabular-nums flex-shrink-0">
            <TrendingUp size={13} aria-hidden="true" />
            <span>+18%</span>
          </span>
        </div>

        <div className="grid grid-cols-6 gap-1.5 items-end h-28 pt-2">
          {MONTHLY_SALES_TREND.map((bar) => (
            <div key={bar.month} className="flex flex-col items-center gap-1 h-full justify-end">
              <span
                className={`text-[11px] font-semibold tabular-nums ${
                  bar.active ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                {bar.label}
              </span>
              <div
                className={`w-full rounded-t-md ${bar.height} ${
                  bar.active
                    ? "bg-primary"
                    : bar.month === "May"
                      ? "bg-farmer-accent/30 border border-farmer-border"
                      : "bg-farmer-container-subtle border border-farmer-border"
                }`}
              />
              <span
                className={`text-[11px] font-semibold ${
                  bar.active ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                {bar.month}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Order Requests Action Cards (Stitch card-action layout) */}
      <section aria-label="Order requests" className="grid gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="m-0 text-[18px] font-semibold text-on-surface">
            Order requests
          </h2>
          <Link to="/farmer/orders" className="text-[13px] font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>

        {data.recentOrders.length === 0 ? (
          <EmptyState
            title="No order requests yet"
            description="Buyer requests for your published listings will appear here."
          />
        ) : (
          <div className="grid gap-2.5">
            {data.recentOrders.map((order) => {
              const isOpen = order.status === ORDER_STATUSES.REQUESTED;
              return (
                <article
                  key={order.id}
                  className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="m-0 text-[16px] font-semibold text-on-surface truncate">
                        {order.product}, {formatQuantity(order.requestedQuantity)}
                      </h3>
                      <p className="m-0 text-[13px] text-on-surface-variant">
                        {order.id} · {order.buyerName} • {order.transport?.pickupPoint} →{" "}
                        {order.transport?.destination}
                      </p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>

                  <p className="m-0 text-[13px] text-on-surface-variant">
                    Preferred date: {formatDate(order.transport?.preferredDate)}
                    {isOpen
                      ? " • Payment is arranged directly between farmer and buyer outside OmishGo."
                      : ""}
                  </p>

                  {!isOpen ? (
                    <div className="flex items-center justify-end">
                      <span className="text-[14px] font-bold text-primary tabular-nums">
                        {formatETB(
                          (Number(order.requestedQuantity) || 0) *
                            (Number(order.agreedPriceETB ?? order.proposedPriceETB ?? order.askingPriceETB) || 0)
                        )}
                      </span>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/60">
                    {isOpen ? (
                      <button
                        type="button"
                        onClick={() => handleQuickAccept(order)}
                        className="min-h-[42px] px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold border-0 cursor-pointer"
                      >
                        Accept
                      </button>
                    ) : null}
                    <Link
                      to={`/farmer/orders/${order.id}`}
                      className="min-h-[42px] px-4 py-2 rounded-lg bg-surface-container text-on-surface border border-border text-[14px] font-semibold inline-flex items-center"
                    >
                      {isOpen ? "Propose changes" : "View details"}
                    </Link>
                  </div>
                </article>
              );
            })}
            <p className="m-0 text-[12px] text-on-surface-variant">
              {DEMO_DISCLOSURES.ORDER_NOT_SALE}
            </p>
          </div>
        )}
      </section>

      {/* 5. Active Produce 2-Column Compact Grid (Stitch exact layout) */}
      <section aria-label="Active produce" className="grid gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="m-0 text-[18px] font-semibold text-on-surface">
            Active produce
          </h2>
          <Link to="/farmer/listings" className="text-[13px] font-semibold text-primary hover:underline">
            Manage all
          </Link>
        </div>

        {data.activeListings.length === 0 ? (
          <EmptyState
            title="No active produce"
            description="Publish a bulk listing to start receiving buyer requests."
          />
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {data.activeListings.slice(0, 4).map((listing) => (
              <Link
                key={listing.id}
                to={`/farmer/listings/${listing.id}/edit`}
                className="bg-surface border border-border rounded-2xl p-3.5 shadow-sm flex flex-col gap-1 hover:border-primary/40 transition-colors"
              >
                <span className="text-[15px] font-semibold text-on-surface truncate">
                  {listing.product}
                </span>
                <span className="text-[12px] text-on-surface-variant tabular-nums">
                  {formatQuantity(listing.availableQuantity)} left
                </span>
                <span className="text-[13px] font-bold text-primary tabular-nums pt-1">
                  {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 6. Offline Drafts Reminder (Stitch exact layout) */}
      {data.draftListings.length > 0 ? (
        <section aria-label="Offline drafts" className="grid gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="m-0 text-[18px] font-semibold text-on-surface">
              Offline drafts
            </h2>
            <Link to="/farmer/drafts" className="text-[13px] font-semibold text-primary hover:underline">
              My drafts ({data.draftListings.length})
            </Link>
          </div>

          {data.draftListings.slice(0, 2).map((draft) => (
            <Link
              key={draft.id}
              to={`/farmer/listings/${draft.id}/edit`}
              className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="m-0 text-[15px] font-semibold text-on-surface truncate">
                    {draft.product}, {formatQuantity(draft.availableQuantity)}
                  </h3>
                  <p className="m-0 text-[13px] text-on-surface-variant">
                    {draft.location}
                  </p>
                </div>
                <StatusBadge status="draft" />
              </div>
              <div>
                <StatusBadge status="waiting_to_sync" />
              </div>
            </Link>
          ))}
        </section>
      ) : null}

      {/* Honest Demo & MVP Scope Disclosure */}
      <DisclosureBanner title="Demo & MVP boundary">
        {DEMO_DISCLOSURES.DIRECT_PAYMENT} {DEMO_DISCLOSURES.MANUAL_TRANSPORT}
      </DisclosureBanner>

      {/* 7. Floating Quick-Add Action Button (pinned to bottom-right of shell) */}
      <Link
        to="/farmer/listings/new"
        aria-label="Create new listing"
        className="fixed z-30 flex items-center justify-center rounded-full bg-primary hover:bg-primary-hover text-white shadow-lg transition-transform active:scale-95"
        style={{
          width: "56px",
          height: "56px",
          bottom: "92px",
          right: "max(16px, calc((100vw - var(--shell-max-width, 430px)) / 2 + 16px))"
        }}
      >
        <Plus size={26} strokeWidth={2.5} aria-hidden="true" />
      </Link>

      {toast ? <Toast message={toast} onClose={() => setToast("")} /> : null}
    </div>
  );
}
