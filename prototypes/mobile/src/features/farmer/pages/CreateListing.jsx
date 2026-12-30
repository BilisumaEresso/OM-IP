import { useNavigate } from "react-router";
import { Card } from "../../../components/ui/index.js";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { useAuth, useConnectivity } from "../../../hooks/useAuth.js";
import { LISTING_STATUSES } from "../../../lib/constants.js";
import ListingForm from "../components/ListingForm.jsx";

export default function CreateListing() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const { isOnline } = useConnectivity();

  function handleSubmit(values) {
    const isDraft = Boolean(values.saveAsDraft);
    const today = new Date().toISOString().slice(0, 10);

    listingRepository.create({
      farmerId: session?.userId,
      farmerName: session?.displayName || "Farmer",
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

  return (
    <div className="page-container grid gap-4">
      <div className="grid gap-1">
        <h1 className="m-0 text-[20px] font-bold text-on-surface">Create listing</h1>
        <p className="m-0 text-[13px] text-on-surface-variant">
          List bulk agricultural produce using Kuntal (100 kg) and ETB.
        </p>
      </div>

      <Card>
        <ListingForm
          defaultLocation={session?.location}
          isOnline={isOnline}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/farmer/listings")}
        />
      </Card>
    </div>
  );
}
