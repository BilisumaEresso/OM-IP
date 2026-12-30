import { useMemo, useState } from "react";
import { MapPin, Send, User } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import {
  Button,
  Card,
  DisclosureBanner,
  EmptyState,
  Input,
  StatusBadge,
  Textarea
} from "../../../components/ui/index.js";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { notificationRepository } from "../../../data/repositories/notification.repository.js";
import { orderRepository } from "../../../data/repositories/order.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, LISTING_STATUSES, ORDER_STATUSES } from "../../../lib/constants.js";
import { formatDate, formatETB, formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";
import { getPlatformMinimum, validateOrderRequest } from "../../../lib/validators.js";
import QuantitySelector from "../components/QuantitySelector.jsx";

function createOrderId() {
  return `ORD-${Math.floor(1100 + Math.random() * 8800)}`;
}

export default function ListingDetails() {
  const { listingId } = useParams();
  const navigate = useNavigate();
  const { session } = useAuth();

  const listing = useMemo(() => listingRepository.getById(listingId), [listingId]);
  const isAvailable = Boolean(
    listing && listing.status === LISTING_STATUSES.AVAILABLE && !listing.isLocalDraft
  );

  const platformMin = listing?.platformMinimumQuantity ?? getPlatformMinimum(listing?.product);
  const farmerMin = listing?.farmerMinimumQuantity ?? 1;
  const effectiveMin = Math.max(Number(platformMin) || 1, Number(farmerMin) || 1);

  const [requestedQuantity, setRequestedQuantity] = useState(String(effectiveMin));
  const [pickupPoint, setPickupPoint] = useState(listing?.location ?? "");
  const [destination, setDestination] = useState(session?.location ?? "");
  const [preferredDate, setPreferredDate] = useState("2026-12-28");
  const [notes, setNotes] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  if (!listing || !isAvailable) {
    return (
      <div className="page-container">
        <EmptyState
          title="Listing unavailable"
          description="This listing could not be found, is closed, or is still an unpublished local draft."
          action={
            <Link to="/buyer/marketplace">
              <Button variant="primary">Back to Marketplace</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const qtyNum = Number(requestedQuantity);
  const estimatedSubtotal =
    Number.isFinite(qtyNum) && qtyNum > 0 ? qtyNum * Number(listing.askingPriceETB || 0) : null;

  function handleSubmit(event) {
    event.preventDefault();

    const validation = validateOrderRequest({
      listing,
      requestedQuantity,
      pickupPoint,
      destination,
      preferredDate
    });

    if (!validation.valid) {
      setFieldErrors(validation.fieldErrors);
      return;
    }

    setFieldErrors({});
    const today = new Date().toISOString().slice(0, 10);
    const orderId = createOrderId();

    orderRepository.create({
      id: orderId,
      listingId: listing.id,
      buyerId: session?.userId,
      buyerName: session?.displayName || "Eligible Buyer",
      farmerId: listing.farmerId,
      farmerName: listing.farmerName,
      product: listing.product,
      requestedQuantity: Number(requestedQuantity),
      unit: listing.unit || "Kuntal",
      askingPriceETB: Number(listing.askingPriceETB),
      proposedPriceETB: Number(listing.askingPriceETB),
      agreedPriceETB: null,
      status: ORDER_STATUSES.REQUESTED,
      transport: {
        pickupPoint: pickupPoint.trim(),
        destination: destination.trim(),
        preferredDate: preferredDate.trim(),
        notes: notes.trim()
      },
      createdAt: today,
      updatedAt: today
    });

    notificationRepository.create({
      recipientId: listing.farmerId,
      type: "order_request",
      title: "New order request",
      message: `${session?.displayName || "Buyer"} requested ${requestedQuantity} Kuntal of ${listing.product} (${pickupPoint.trim()} -> ${destination.trim()}).`,
      createdAt: new Date().toISOString(),
      readStatus: false,
      relatedRecordId: orderId
    });

    navigate(`/buyer/orders/${orderId}`);
  }

  return (
    <div className="page-container grid gap-4">
      <h1 className="sr-only">Listing Details</h1>

      {/* Listing Summary Card */}
      <Card as="section" variant="buyer" className="grid gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 grid gap-0.5">
            <h2 className="m-0 text-[20px] font-bold text-on-surface">{listing.product}</h2>
            <p className="m-0 text-[13px] text-on-surface-variant">{listing.grade || "Standard grade"}</p>
          </div>
          <StatusBadge status={listing.status} />
        </div>

        <p className="m-0 text-[22px] font-bold text-buyer-text-deep tabular-nums">
          {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
        </p>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/70 text-[13px]">
          <div className="grid gap-0.5">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">Available stock</span>
            <strong className="text-on-surface tabular-nums">{formatQuantity(listing.availableQuantity, { includeWeight: true })}</strong>
          </div>
          <div className="grid gap-0.5 text-right">
            <span className="text-[11px] uppercase tracking-wide text-on-surface-variant">Updated</span>
            <span className="text-on-surface">{formatDate(listing.updatedAt)}</span>
          </div>
          <div className="grid gap-0.5">
            <span className="inline-flex items-center gap-1 text-on-surface-variant">
              <User size={13} aria-hidden="true" />
              <span>{listing.farmerName}</span>
            </span>
          </div>
          <div className="grid gap-0.5 text-right">
            <span className="inline-flex items-center justify-end gap-1 text-on-surface-variant">
              <MapPin size={13} aria-hidden="true" />
              <span>{listing.location}</span>
            </span>
          </div>
        </div>

        {listing.description ? (
          <p className="m-0 text-[13px] text-on-surface leading-5 pt-1 border-t border-border/70">
            {listing.description}
          </p>
        ) : null}
      </Card>

      {/* Order Request Form */}
      <Card as="section" className="grid gap-4">
        <div className="grid gap-0.5">
          <h2 className="m-0 text-[17px] font-bold text-on-surface">Request bulk order</h2>
          <p className="m-0 text-[12px] text-on-surface-variant">
            {DEMO_DISCLOSURES.ORDER_NOT_SALE}
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="grid gap-4">
          <QuantitySelector
            value={requestedQuantity}
            onChange={(val) => {
              setRequestedQuantity(val);
              if (fieldErrors.requestedQuantity) {
                setFieldErrors((prev) => ({ ...prev, requestedQuantity: "" }));
              }
            }}
            farmerMinimumQuantity={farmerMin}
            platformMinimumQuantity={platformMin}
            availableQuantity={listing.availableQuantity}
            error={fieldErrors.requestedQuantity}
          />

          <Input
            label="Pickup point (manual transport)"
            name="pickupPoint"
            value={pickupPoint}
            onChange={(e) => setPickupPoint(e.target.value)}
            error={fieldErrors.pickupPoint}
          />

          <Input
            label="Destination"
            name="destination"
            placeholder="e.g. Adama Market"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            error={fieldErrors.destination}
          />

          <Input
            label="Preferred pickup date"
            name="preferredDate"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            error={fieldErrors.preferredDate}
          />

          <Textarea
            label="Transport / packaging notes (optional)"
            name="notes"
            rows={2}
            placeholder="Vehicle coordination or sack preferences."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <div className="rounded-xl bg-surface-container/60 border border-border px-3.5 py-2.5 grid gap-1">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-on-surface-variant">Estimated produce value</span>
              <strong className="text-[15px] text-on-surface tabular-nums">
                {estimatedSubtotal ? formatETB(estimatedSubtotal) : "—"}
              </strong>
            </div>
            <p className="m-0 text-[11px] text-on-surface-variant">
              {DEMO_DISCLOSURES.BUYER_SERVICE_FEE}
            </p>
          </div>

          <DisclosureBanner title="Direct payment & manual transport">
            {DEMO_DISCLOSURES.DIRECT_PAYMENT} {DEMO_DISCLOSURES.MANUAL_TRANSPORT}
          </DisclosureBanner>

          <Button type="submit" variant="primary" fullWidth>
            <Send size={17} aria-hidden="true" />
            <span>Submit order request</span>
          </Button>
        </form>
      </Card>
    </div>
  );
}
