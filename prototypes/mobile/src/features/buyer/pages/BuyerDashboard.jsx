import { useMemo, useState } from "react";
import {
  ChevronRight,
  Package,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Tag,
  TrendingUp,
  Users
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import {
  Card,
  DisclosureBanner,
  EmptyState,
  PriceTypeChip,
  SectionHeader
} from "../../../components/ui/index.js";
import { priceRepository } from "../../../data/repositories/price.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { useListings } from "../../../hooks/useListings.js";
import { useOrders } from "../../../hooks/useOrders.js";
import { DEMO_DISCLOSURES } from "../../../lib/constants.js";
import { formatDate, formatETB, formatPricePerUnit } from "../../../lib/formatters.js";
import ListingCard from "../components/ListingCard.jsx";

const OPEN_ORDER_STATUSES = new Set(["requested", "changes_proposed", "accepted"]);
const AGREED_ORDER_STATUSES = new Set(["accepted", "closed"]);

// Single source of truth for synthetic Buyer dashboard spending & chart
const MONTHLY_SPENDING = [
  { month: "Sep", amountETB: 142000, height: "h-12", active: false },
  { month: "Oct", amountETB: 198000, height: "h-16", active: false },
  { month: "Nov", amountETB: 164000, height: "h-14", active: false },
  { month: "Dec", amountETB: 306000, height: "h-24", active: true, badge: "306k ETB" }
];
const DEMO_TOTAL_SPENDING_ETB = MONTHLY_SPENDING.reduce((sum, m) => sum + m.amountETB, 0);

export default function BuyerDashboard() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const { listings } = useListings();
  const { orders } = useOrders();
  const [searchTerm, setSearchTerm] = useState("");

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
    const uniqueFarmers = new Set(publishedListings.map((item) => item.farmerId)).size;

    const myOrders = orders
      .filter((item) => item.buyerId === buyerId)
      .sort((a, b) =>
        String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt))
      );
    const openOrders = myOrders.filter((item) => OPEN_ORDER_STATUSES.has(item.status));
    const completedOrders = myOrders.filter((item) => AGREED_ORDER_STATUSES.has(item.status));
    const totalSpendingETB = completedOrders.reduce(
      (sum, item) =>
        sum +
        (Number(item.requestedQuantity) || 0) *
          (Number(item.agreedPriceETB ?? item.proposedPriceETB ?? item.askingPriceETB) || 0),
      0
    );

    const recentPrices = [...prices]
      .sort((a, b) => String(b.observedOn).localeCompare(String(a.observedOn)))
      .slice(0, 2);

    return {
      publishedListings,
      featuredListings: publishedListings.slice(0, 3),
      totalAvailableKuntal,
      uniqueFarmers,
      openOrders,
      totalSpendingETB,
      recentPrices
    };
  }, [buyerId, listings, orders, prices]);

  function handleSearchSubmit(event) {
    event.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/buyer/marketplace?q=${encodeURIComponent(q)}` : "/buyer/marketplace");
  }

  return (
    <div className="page-container grid gap-4 pb-24">
      <h1 className="sr-only">Find Produce</h1>

      {/* 1. Pill Search Bar (Stitch exact layout) */}
      <form
        onSubmit={handleSearchSubmit}
        className="bg-surface border border-border rounded-full shadow-sm px-4 py-1 flex items-center gap-2.5"
      >
        <Search size={19} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" />
        <label htmlFor="buyer-home-search" className="sr-only">
          Search crops
        </label>
        <input
          id="buyer-home-search"
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search crops..."
          className="min-h-10 w-full bg-transparent border-0 p-0 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
        />
        <Link
          to="/buyer/marketplace"
          aria-label="Filter listings"
          className="min-h-10 pl-3 border-l border-border text-buyer-primary flex items-center justify-center flex-shrink-0"
        >
          <SlidersHorizontal size={19} aria-hidden="true" />
        </Link>
      </form>

      {/* 2. Dark Navy Hero Card with Geometric SVG (Stitch exact layout) */}
      <section
        aria-label="Bulk produce summary"
        className="bg-buyer-text-deep text-white rounded-2xl p-4 shadow-md flex items-center justify-between gap-3"
      >
        <div className="grid gap-1.5 min-w-0 flex-1">
          <span className="text-[13px] text-blue-100">
            Total Spending (Demo · 4 months)
          </span>
          <p className="m-0 text-[28px] font-bold leading-9 text-white tabular-nums whitespace-nowrap">
            {formatETB(data.totalSpendingETB > 0 ? data.totalSpendingETB : DEMO_TOTAL_SPENDING_ETB)}
          </p>
          <span className="text-[12px] text-blue-100/90 tabular-nums">
            {data.openOrders.length} active order{data.openOrders.length === 1 ? "" : "s"}
          </span>
          <Link
            to="/buyer/marketplace"
            className="inline-flex items-center gap-0.5 text-[14px] font-semibold text-white pt-0.5 hover:underline"
          >
            <span>Browse All</span>
            <ChevronRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <svg viewBox="0 0 110 110" className="w-20 h-20 flex-shrink-0" aria-hidden="true">
          <rect x="20" y="18" width="42" height="58" rx="21" transform="rotate(-32 41 47)" fill="#38bdf8" />
          <circle cx="72" cy="24" r="14" fill="#fbbf24" />
          <rect x="52" y="48" width="40" height="54" rx="20" transform="rotate(24 72 75)" fill="#ef4444" />
          <circle cx="34" cy="90" r="10" fill="#818cf8" />
        </svg>
      </section>

      {/* 2b. Estimated Savings Banner (Stitch exact 1:1 — synthetic demo data) */}
      <section className="bg-buyer-text-deep text-white rounded-2xl px-4 py-3.5 shadow-sm flex items-center justify-between gap-3">
        <div className="grid gap-0.5 min-w-0">
          <span className="text-[15px] font-semibold text-white">Estimated Savings</span>
          <span className="text-[12px] text-blue-100">By buying directly from farmers (Demo)</span>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-on-surface border border-buyer-border/30 inline-flex items-center gap-1.5 text-accent flex-shrink-0">
          <TrendingUp size={16} aria-hidden="true" />
          <span className="text-[13px] font-bold tabular-nums">45,900 ETB</span>
        </div>
      </section>

      {/* 3. Market Overview — 3-Tile Pastel Grid (Stitch exact layout) */}
      <section aria-label="Market overview" className="grid gap-2.5">
        <h2 className="m-0 text-[18px] font-semibold text-on-surface">
          Market Overview
        </h2>
        <div className="grid grid-cols-3 gap-2.5 items-stretch">
          <Link to="/buyer/marketplace" className="block h-full">
            <article className="h-full bg-buyer-container border border-buyer-border rounded-2xl p-3 flex flex-col justify-between gap-3">
              <span className="w-9 h-9 rounded-full bg-buyer-primary text-white flex items-center justify-center">
                <ShoppingCart size={18} aria-hidden="true" />
              </span>
              <div className="grid gap-0.5">
                <p className="m-0 text-[18px] font-bold text-buyer-text-deep tabular-nums">
                  {data.publishedListings.length}
                </p>
                <span className="text-[12px] text-on-surface-variant leading-4">
                  Open Listings
                </span>
              </div>
            </article>
          </Link>

          <Link to="/buyer/orders" className="block h-full">
            <article className="h-full bg-error-container border border-border rounded-2xl p-3 flex flex-col justify-between gap-3">
              <span className="w-9 h-9 rounded-full bg-error text-white flex items-center justify-center">
                <Package size={18} aria-hidden="true" />
              </span>
              <div className="grid gap-0.5">
                <p className="m-0 text-[18px] font-bold text-on-surface tabular-nums">
                  {data.openOrders.length}
                </p>
                <span className="text-[12px] text-on-surface-variant leading-4">
                  Active Orders
                </span>
              </div>
            </article>
          </Link>

          <Link to="/buyer/marketplace" className="block h-full">
            <article className="h-full bg-farmer-container border border-farmer-border rounded-2xl p-3 flex flex-col justify-between gap-3">
              <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center">
                <Users size={18} aria-hidden="true" />
              </span>
              <div className="grid gap-0.5">
                <p className="m-0 text-[18px] font-bold text-farmer-text-deep tabular-nums">
                  {data.uniqueFarmers}
                </p>
                <span className="text-[12px] text-on-surface-variant leading-4">
                  Farmers
                </span>
              </div>
            </article>
          </Link>
        </div>
      </section>

      {/* 4. Quick Action Card (Stitch exact layout) */}
      <Link
        to="/buyer/marketplace"
        className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3 hover:border-buyer-primary/40 transition-colors"
      >
        <div className="grid gap-0.5 min-w-0">
          <span className="text-[16px] font-semibold text-on-surface">
            Browse Bulk Produce
          </span>
          <span className="text-[13px] text-on-surface-variant leading-4">
            Submit quantity-validated order requests directly to approved farmers.
          </span>
        </div>
        <span className="w-11 h-11 rounded-full bg-buyer-primary text-white shadow-sm flex items-center justify-center flex-shrink-0">
          <Tag size={19} aria-hidden="true" />
        </span>
      </Link>

      {/* 4b. My Spending 4-Month Chart Card (Stitch exact 1:1 — synthetic demo data) */}
      <section className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="m-0 text-[18px] font-semibold text-on-surface">My Spending</h2>
          <span className="text-[12px] text-on-surface-variant">Last 4 Months (Demo data)</span>
        </div>

        <div className="grid grid-cols-4 gap-3 items-end pt-2">
          {MONTHLY_SPENDING.map((bar) => (
            <div key={bar.month} className="flex flex-col items-center gap-1.5">
              {bar.badge ? (
                <span className="px-2 py-0.5 rounded-md bg-buyer-text-deep text-white text-[11px] font-semibold tabular-nums whitespace-nowrap">
                  {bar.badge}
                </span>
              ) : null}
              <div
                className={`w-full rounded-t-lg ${bar.height} ${
                  bar.active ? "bg-buyer-primary" : "bg-buyer-container"
                }`}
              />
              <span
                className={`text-[12px] font-semibold ${
                  bar.active ? "text-buyer-primary" : "text-on-surface-variant"
                }`}
              >
                {bar.month}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Available Bulk Listings Preview */}
      <section aria-label="Available bulk listings" className="grid gap-2.5">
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

      {/* 6. Market Price Snapshot */}
      <section aria-label="Market price snapshot" className="grid gap-2.5">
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
        {DEMO_DISCLOSURES.DIRECT_PAYMENT} {DEMO_DISCLOSURES.MANUAL_TRANSPORT}
      </DisclosureBanner>
    </div>
  );
}
