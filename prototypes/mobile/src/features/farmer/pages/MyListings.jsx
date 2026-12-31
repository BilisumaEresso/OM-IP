import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Link, useLocation } from "react-router";
import {
  Button,
  ConfirmDialog,
  DisclosureBanner,
  EmptyState,
  SearchBar,
  Tabs,
  Toast
} from "../../../components/ui/index.js";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { useAuth, useConnectivity } from "../../../hooks/useAuth.js";
import { useListings } from "../../../hooks/useListings.js";
import { DEMO_DISCLOSURES, LISTING_STATUSES } from "../../../lib/constants.js";
import ListingCard from "../components/ListingCard.jsx";

export default function MyListings() {
  const location = useLocation();
  const { session } = useAuth();
  const { isOnline } = useConnectivity();
  const { listings, refreshListings } = useListings();

  const initialTab = location.pathname.endsWith("/drafts") ? "drafts" : "all";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [query, setQuery] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);
  const [toast, setToast] = useState("");

  const farmerId = session?.userId;

  const myListings = useMemo(
    () =>
      listings
        .filter((item) => item.farmerId === farmerId)
        .sort((a, b) => String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt))),
    [farmerId, listings]
  );

  const counts = useMemo(() => {
    const available = myListings.filter((item) => item.status === LISTING_STATUSES.AVAILABLE && !item.isLocalDraft).length;
    const drafts = myListings.filter((item) => item.status === LISTING_STATUSES.DRAFT || item.isLocalDraft).length;
    const closed = myListings.filter((item) => item.status === LISTING_STATUSES.CLOSED).length;
    return { all: myListings.length, available, drafts, closed };
  }, [myListings]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return myListings.filter((item) => {
      const isDraft = item.status === LISTING_STATUSES.DRAFT || item.isLocalDraft;
      if (activeTab === "available" && !(item.status === LISTING_STATUSES.AVAILABLE && !item.isLocalDraft)) return false;
      if (activeTab === "drafts" && !isDraft) return false;
      if (activeTab === "closed" && item.status !== LISTING_STATUSES.CLOSED) return false;
      if (!q) return true;
      return (
        String(item.product || "").toLowerCase().includes(q) ||
        String(item.location || "").toLowerCase().includes(q) ||
        String(item.grade || "").toLowerCase().includes(q)
      );
    });
  }, [activeTab, myListings, query]);

  const tabs = [
    { key: "all", label: "All", count: counts.all },
    { key: "available", label: "Available", count: counts.available },
    { key: "drafts", label: "Drafts", count: counts.drafts },
    { key: "closed", label: "Closed", count: counts.closed }
  ];

  function handlePublish(listing) {
    if (!isOnline) {
      setToast("Cannot publish while offline. Reconnect to publish this draft.");
      return;
    }
    listingRepository.update(listing.id, {
      status: LISTING_STATUSES.AVAILABLE,
      isLocalDraft: false,
      syncStatus: "confirmed",
      updatedAt: new Date().toISOString().slice(0, 10)
    });
    refreshListings();
    setToast(`Published ${listing.product} (demo localStorage).`);
  }

  function handleToggleStatus(listing) {
    const nextStatus =
      listing.status === LISTING_STATUSES.CLOSED
        ? LISTING_STATUSES.AVAILABLE
        : LISTING_STATUSES.CLOSED;
    listingRepository.update(listing.id, {
      status: nextStatus,
      isLocalDraft: false,
      updatedAt: new Date().toISOString().slice(0, 10)
    });
    refreshListings();
    setToast(
      nextStatus === LISTING_STATUSES.CLOSED
        ? `Closed ${listing.product}.`
        : `Reopened ${listing.product}.`
    );
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    listingRepository.remove(pendingDelete.id);
    refreshListings();
    setToast(`Deleted ${pendingDelete.product}.`);
    setPendingDelete(null);
  }

  return (
    <div className="page-container grid gap-4">
      <h1 className="sr-only">{activeTab === "drafts" ? "My Drafts" : "My Listings"}</h1>

      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="m-0 text-[22px] font-bold tracking-tight text-on-surface">
              {activeTab === "drafts" ? "My drafts" : "My listings"}
            </h2>
            {!isOnline ? (
              <span className="px-2.5 py-0.5 rounded-full bg-status-pending-bg text-status-pending text-[11px] font-semibold">
                Offline mode
              </span>
            ) : null}
          </div>
          <p className="m-0 text-[12px] text-on-surface-variant">
            Manage published stock and offline drafts ({counts.all} total)
          </p>
        </div>
        <Link to="/farmer/listings/new">
          <Button variant="primary">
            <Plus size={17} aria-hidden="true" />
            <span>New</span>
          </Button>
        </Link>
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        onClear={() => setQuery("")}
        placeholder="Search crop, grade, or location..."
      />

      <Tabs items={tabs} activeKey={activeTab} onChange={setActiveTab} />

      {activeTab === "drafts" || counts.drafts > 0 ? (
        <DisclosureBanner title="Draft status">
          {DEMO_DISCLOSURES.OFFLINE_DRAFT}
        </DisclosureBanner>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          title="No listings match"
          description={
            query
              ? "Try clearing your search filter."
              : activeTab === "drafts"
                ? "You have no local drafts waiting to sync."
                : "Create your first bulk produce listing to get started."
          }
          action={
            <Link to="/farmer/listings/new">
              <Button variant="primary">Create listing</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-3">
          {filtered.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onPublish={handlePublish}
              onToggleStatus={handleToggleStatus}
              onDeleteRequest={setPendingDelete}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete listing?"
        message={
          pendingDelete
            ? `Remove "${pendingDelete.product}" (${pendingDelete.availableQuantity} Kuntal) from your local demo listings?`
            : ""
        }
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />

      {toast ? (
        <Toast message={toast} onClose={() => setToast("")} />
      ) : null}
    </div>
  );
}
