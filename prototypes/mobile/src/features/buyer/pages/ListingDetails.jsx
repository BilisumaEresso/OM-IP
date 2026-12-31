import { useMemo, useRef, useState } from "react";
import { MessageSquare, Send, Sprout, User } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import {
  Button,
  DisclosureBanner,
  EmptyState,
  Input,
  PriceTypeChip,
  Textarea
} from "../../../components/ui/index.js";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { messageRepository } from "../../../data/repositories/message.repository.js";
import { notificationRepository } from "../../../data/repositories/notification.repository.js";
import { orderRepository } from "../../../data/repositories/order.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, LISTING_STATUSES, ORDER_STATUSES, PRICE_TYPES } from "../../../lib/constants.js";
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
  const orderFormRef = useRef(null);

  const listing = useMemo(() => listingRepository.getById(listingId), [listingId]);
  const isAvailable = Boolean(
    listing && listing.status === LISTING_STATUSES.AVAILABLE && !listing.isLocalDraft
  );

  const existingConversationId = useMemo(() => {
    if (!listing || !session?.userId) return null;
    const match = messageRepository
      .getAll()
      .find(
        (m) =>
          m.listingId === listing.id &&
          m.farmerId === listing.farmerId &&
          m.buyerId === session.userId
      );
    return match?.conversationId ?? null;
  }, [listing, session?.userId]);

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

  function scrollToOrderForm() {
    orderFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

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
    <div className="page-container grid gap-4 pb-24">
      <h1 className="sr-only">Listing Details</h1>

      {/* 1. Harvest Preview & Asking Price Card (Stitch Listing Details) */}
      <section className="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-2.5">
        <div className="w-full h-36 rounded-lg bg-farmer-container-subtle border border-farmer-border flex flex-col items-center justify-center gap-1.5 text-primary">
          <Sprout size={36} aria-hidden="true" />
          <span className="text-[13px] font-medium">{listing.product} harvest preview</span>
        </div>

        <div className="flex items-start justify-between gap-2 pt-1">
          <h2 className="m-0 text-[22px] font-bold leading-7 text-buyer-text-deep">
            {listing.product}
          </h2>
          <PriceTypeChip priceType={PRICE_TYPES.LISTING_ASKING} />
        </div>

        <p className="m-0 text-[18px] font-semibold text-buyer-primary tabular-nums">
          {formatPricePerUnit(listing.askingPriceETB, listing.unit)}
        </p>

        <p className="m-0 text-[13px] text-on-surface-variant">
          {listing.location} • Updated {formatDate(listing.updatedAt)}
        </p>

        {listing.description ? (
          <p className="m-0 text-[13px] text-on-surface leading-5 pt-2 border-t border-border/70">
            {listing.description}
          </p>
        ) : null}
      </section>

      {/* 2. Quantity Rules Card (Stitch Listing Details) */}
      <section className="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-2">
        <h3 className="m-0 text-[16px] font-semibold text-on-surface">Quantity rules</h3>
        <div className="flex justify-between gap-2 text-[13px]">
          <span className="text-on-surface-variant">Available quantity</span>
          <span className="font-semibold text-on-surface tabular-nums">
            {formatQuantity(listing.availableQuantity, { includeWeight: true })}
          </span>
        </div>
        <div className="flex justify-between gap-2 text-[13px]">
          <span className="text-on-surface-variant">Farmer minimum</span>
          <span className="font-semibold text-on-surface tabular-nums">
            {formatQuantity(farmerMin)}
          </span>
        </div>
        <div className="flex justify-between gap-2 text-[13px]">
          <span className="text-on-surface-variant">Platform minimum</span>
          <span className="font-semibold text-on-surface tabular-nums">
            {formatQuantity(platformMin)}
          </span>
        </div>
      </section>

      {/* 3. Approved Farmer Card (Stitch Listing Details) */}
      <section className="bg-surface border border-border rounded-xl p-4 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-farmer-container text-primary flex items-center justify-center flex-shrink-0">
            <User size={20} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="m-0 text-[14px] font-semibold text-on-surface truncate">
              {listing.farmerName}
            </p>
            <p className="m-0 text-[13px] text-on-surface-variant truncate">
              Approved Farmer • {listing.location}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Service Fee & Direct Payment Disclosure (Stitch Listing Details) */}
      <DisclosureBanner title="Direct payment & manual transport">
        {DEMO_DISCLOSURES.BUYER_SERVICE_FEE} {DEMO_DISCLOSURES.DIRECT_PAYMENT}{" "}
        {DEMO_DISCLOSURES.MANUAL_TRANSPORT}
      </DisclosureBanner>

      {/* 5. Dual Quick Action Row (Stitch Listing Details) */}
      <section className="grid grid-cols-2 gap-2.5">
        <Link
          to={
            existingConversationId
              ? `/buyer/messages/${existingConversationId}`
              : "/buyer/messages"
          }
          className="min-h-[48px] px-3 py-2 rounded-lg bg-surface hover:bg-surface-dim text-on-surface border border-border inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold"
        >
          <MessageSquare size={17} className="text-buyer-primary" aria-hidden="true" />
          <span>Contact farmer</span>
        </Link>
        <button
          type="button"
          onClick={scrollToOrderForm}
          className="min-h-[48px] px-3 py-2 rounded-lg bg-buyer-primary hover:bg-buyer-secondary text-white border-0 text-[14px] font-semibold cursor-pointer"
        >
          Request order
        </button>
      </section>

      {/* 6. Inline Order Request Form (Stitch Order Request Form) */}
      <section
        ref={orderFormRef}
        className="bg-surface border border-border rounded-xl p-4 shadow-sm grid gap-4"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="grid gap-0.5 min-w-0">
            <h2 className="m-0 text-[17px] font-semibold text-buyer-text-deep">
              Request order
            </h2>
            <p className="m-0 text-[12px] text-on-surface-variant">
              {DEMO_DISCLOSURES.ORDER_NOT_SALE}
            </p>
          </div>
          <PriceTypeChip priceType={PRICE_TYPES.LISTING_ASKING} />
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
            label="Pickup location"
            name="pickupPoint"
            value={pickupPoint}
            onChange={(e) => setPickupPoint(e.target.value)}
            error={fieldErrors.pickupPoint}
          />

          <Input
            label="Destination"
            name="destination"
            placeholder="e.g. Adama Wholesale Market"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            error={fieldErrors.destination}
          />

          <Input
            label="Preferred date"
            name="preferredDate"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            error={fieldErrors.preferredDate}
          />

          <Textarea
            label="Notes for farmer"
            name="notes"
            rows={3}
            placeholder="Packaging or pickup time details..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <div className="rounded-xl bg-surface-dim border border-border px-3.5 py-2.5 grid gap-1">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-on-surface-variant">Estimated produce value</span>
              <strong className="text-[15px] text-on-surface tabular-nums">
                {estimatedSubtotal ? formatETB(estimatedSubtotal) : "—"}
              </strong>
            </div>
            <p className="m-0 text-[12px] text-on-surface-variant">
              {DEMO_DISCLOSURES.BUYER_SERVICE_FEE}
            </p>
          </div>

          <Button type="submit" variant="buyer" fullWidth>
            <Send size={17} aria-hidden="true" />
            <span>Submit order request</span>
          </Button>
        </form>
      </section>
    </div>
  );
}
