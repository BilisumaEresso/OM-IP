import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState
} from "../../../components/ui/index.js";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { useAuth, useConnectivity } from "../../../hooks/useAuth.js";
import { LISTING_STATUSES } from "../../../lib/constants.js";
import ListingForm from "../components/ListingForm.jsx";

export default function EditListing() {
  const { listingId } = useParams();
  const navigate = useNavigate();
  const { session } = useAuth();
  const { isOnline } = useConnectivity();
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const listing = useMemo(() => listingRepository.getById(listingId), [listingId]);
  const isOwner = Boolean(listing && listing.farmerId === session?.userId);

  if (!listing || !isOwner) {
    return (
      <div className="page-container">
        <EmptyState
          title="Listing not found"
          description="This listing does not exist or belongs to another demo account."
          action={
            <Link to="/farmer/listings">
              <Button variant="primary">Back to My Listings</Button>
            </Link>
          }
        />
      </div>
    );
  }

  function handleSubmit(values) {
    const isDraft = Boolean(values.saveAsDraft);
    const today = new Date().toISOString().slice(0, 10);

    listingRepository.update(listing.id, {
      product: values.product,
      grade: values.grade,
      location: values.location,
      availableQuantity: values.availableQuantity,
      farmerMinimumQuantity: values.farmerMinimumQuantity,
      platformMinimumQuantity: values.platformMinimumQuantity,
      unit: values.unit,
      askingPriceETB: values.askingPriceETB,
      description: values.description,
      status: isDraft ? LISTING_STATUSES.DRAFT : LISTING_STATUSES.AVAILABLE,
      syncStatus: isDraft ? "waiting_to_sync" : "confirmed",
      isLocalDraft: isDraft,
      updatedAt: today
    });

    navigate(isDraft ? "/farmer/drafts" : "/farmer/listings");
  }

  function handleDelete() {
    listingRepository.remove(listing.id);
    navigate("/farmer/listings");
  }

  return (
    <div className="page-container grid gap-4">
      <div className="flex items-start justify-between gap-2">
        <div className="grid gap-1">
          <h1 className="m-0 text-[20px] font-bold text-on-surface">Edit listing</h1>
          <p className="m-0 text-[13px] text-on-surface-variant">
            {listing.product} · {listing.id}
          </p>
        </div>
        <Button
          variant="ghost"
          aria-label="Delete listing"
          onClick={() => setConfirmDeleteOpen(true)}
        >
          <Trash2 size={18} aria-hidden="true" className="text-status-rejected" />
        </Button>
      </div>

      <Card>
        <ListingForm
          initialValues={listing}
          isOnline={isOnline}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/farmer/listings")}
          submitPublishLabel="Save & publish"
          submitDraftLabel="Save as draft"
        />
      </Card>

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete listing?"
        message={`Remove "${listing.product}" (${listing.availableQuantity} Kuntal) from your local demo listings?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  );
}
