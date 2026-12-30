import { useMemo, useState } from "react";
import { CheckCircle2, Edit3, XCircle } from "lucide-react";
import { Link, useParams } from "react-router";
import {
  Button,
  Card,
  DisclosureBanner,
  EmptyState,
  Input,
  Textarea,
  Toast
} from "../../../components/ui/index.js";
import { notificationRepository } from "../../../data/repositories/notification.repository.js";
import { orderRepository } from "../../../data/repositories/order.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, ORDER_STATUSES, ROLES } from "../../../lib/constants.js";
import { canTransitionOrderStatus } from "../../../lib/validators.js";
import OrderSummary from "../components/OrderSummary.jsx";

export default function OrderDetails() {
  const { orderId } = useParams();
  const { session } = useAuth();
  const role = session?.role === ROLES.FARMER ? ROLES.FARMER : ROLES.BUYER;

  const [order, setOrder] = useState(() => orderRepository.getById(orderId));
  const [showProposeForm, setShowProposeForm] = useState(false);
  const [proposedPrice, setProposedPrice] = useState(
    String(order?.proposedPriceETB ?? order?.askingPriceETB ?? "")
  );
  const [proposedDate, setProposedDate] = useState(order?.transport?.preferredDate ?? "");
  const [responseNote, setResponseNote] = useState("");
  const [toast, setToast] = useState("");

  const isParticipant = useMemo(() => {
    if (!order || !session) return false;
    return order.farmerId === session.userId || order.buyerId === session.userId;
  }, [order, session]);

  if (!order || !isParticipant) {
    return (
      <div className="page-container">
        <EmptyState
          title="Order not found"
          description="This order request does not exist or belongs to another demo account."
          action={
            <Link to={role === ROLES.FARMER ? "/farmer/orders" : "/buyer/orders"}>
              <Button variant="primary">Back to orders</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const canAccept = canTransitionOrderStatus(order.status, ORDER_STATUSES.ACCEPTED, role);
  const canPropose = canTransitionOrderStatus(order.status, ORDER_STATUSES.CHANGES_PROPOSED, role);
  const canReject = canTransitionOrderStatus(order.status, ORDER_STATUSES.REJECTED, role);
  const canWithdraw = canTransitionOrderStatus(order.status, ORDER_STATUSES.WITHDRAWN, role);
  const canClose = canTransitionOrderStatus(order.status, ORDER_STATUSES.CLOSED, role);

  const hasActions = canAccept || canPropose || canReject || canWithdraw || canClose;

  function applyUpdate(nextStatus, extra = {}, notifyTitle = "Order updated", notifyMessage = "") {
    const today = new Date().toISOString().slice(0, 10);
    const updated = orderRepository.update(order.id, {
      status: nextStatus,
      updatedAt: today,
      ...extra
    });
    if (!updated) return;
    setOrder(updated);

    const recipientId = role === ROLES.FARMER ? order.buyerId : order.farmerId;
    notificationRepository.create({
      recipientId,
      type: "order_update",
      title: notifyTitle,
      message: notifyMessage || `${order.id} (${order.product}) status changed to ${nextStatus}.`,
      createdAt: new Date().toISOString(),
      readStatus: false,
      relatedRecordId: order.id
    });
    setShowProposeForm(false);
    setResponseNote("");
    setToast(`Order ${order.id} updated (${nextStatus.replaceAll("_", " ")}).`);
  }

  function handleProposeSubmit(event) {
    event.preventDefault();
    const numericPrice = Number(proposedPrice);
    const finalPrice = Number.isFinite(numericPrice) && numericPrice > 0 ? numericPrice : order.proposedPriceETB;
    applyUpdate(
      ORDER_STATUSES.CHANGES_PROPOSED,
      {
        proposedPriceETB: finalPrice,
        transport: {
          ...order.transport,
          preferredDate: proposedDate || order.transport?.preferredDate,
          notes: responseNote.trim() || order.transport?.notes
        }
      },
      "Changes proposed",
      `Farmer proposed ${finalPrice} ETB / Kuntal and pickup ${proposedDate || order.transport?.preferredDate}.`
    );
  }

  return (
    <div className="page-container grid gap-4">
      <h1 className="sr-only">Order Details</h1>

      <OrderSummary order={order} role={role} />

      {hasActions ? (
        <Card as="section" className="grid gap-3">
          <h3 className="m-0 text-[15px] font-bold text-on-surface">
            {role === ROLES.FARMER ? "Respond to request" : "Order actions"}
          </h3>

          {canAccept ? (
            <Button
              variant="primary"
              fullWidth
              onClick={() =>
                applyUpdate(
                  ORDER_STATUSES.ACCEPTED,
                  { agreedPriceETB: order.proposedPriceETB ?? order.askingPriceETB },
                  "Order accepted",
                  `${order.id} (${order.product}) terms were accepted. Coordinate payment and transport directly.`
                )
              }
            >
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>{role === ROLES.FARMER ? "Accept request" : "Accept proposed terms"}</span>
            </Button>
          ) : null}

          {canPropose ? (
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowProposeForm((prev) => !prev)}
            >
              <Edit3 size={17} aria-hidden="true" />
              <span>{showProposeForm ? "Cancel proposal" : "Propose changes"}</span>
            </Button>
          ) : null}

          {showProposeForm ? (
            <form onSubmit={handleProposeSubmit} className="grid gap-3 rounded-xl bg-surface-container/60 p-3 border border-border">
              <Input
                label="Proposed price (ETB / Kuntal)"
                name="proposedPrice"
                type="number"
                min="1"
                value={proposedPrice}
                onChange={(e) => setProposedPrice(e.target.value)}
              />
              <Input
                label="Proposed pickup date"
                name="proposedDate"
                type="date"
                value={proposedDate}
                onChange={(e) => setProposedDate(e.target.value)}
              />
              <Textarea
                label="Note to buyer"
                name="responseNote"
                rows={2}
                placeholder="Explain proposed date or price adjustment."
                value={responseNote}
                onChange={(e) => setResponseNote(e.target.value)}
              />
              <Button type="submit" variant="primary" fullWidth>
                Send updated proposal
              </Button>
            </form>
          ) : null}

          {canClose ? (
            <Button
              variant="primary"
              fullWidth
              onClick={() =>
                applyUpdate(
                  ORDER_STATUSES.CLOSED,
                  {},
                  "Handover closed",
                  `${order.id} (${order.product}) marked closed after direct handover.`
                )
              }
            >
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>Mark handover closed</span>
            </Button>
          ) : null}

          {canReject ? (
            <Button
              variant="outline"
              fullWidth
              onClick={() =>
                applyUpdate(
                  ORDER_STATUSES.REJECTED,
                  {},
                  "Order declined",
                  `${order.id} (${order.product}) was declined by the farmer.`
                )
              }
            >
              <XCircle size={17} aria-hidden="true" className="text-status-rejected" />
              <span>Decline request</span>
            </Button>
          ) : null}

          {canWithdraw ? (
            <Button
              variant="outline"
              fullWidth
              onClick={() =>
                applyUpdate(
                  ORDER_STATUSES.WITHDRAWN,
                  {},
                  "Order withdrawn",
                  `${order.id} (${order.product}) was withdrawn by the buyer.`
                )
              }
            >
              <XCircle size={17} aria-hidden="true" className="text-status-rejected" />
              <span>Withdraw request</span>
            </Button>
          ) : null}
        </Card>
      ) : null}

      <DisclosureBanner title="Payment & transport boundary">
        {DEMO_DISCLOSURES.DIRECT_PAYMENT} {DEMO_DISCLOSURES.MANUAL_TRANSPORT}
      </DisclosureBanner>

      {toast ? <Toast message={toast} onClose={() => setToast("")} /> : null}
    </div>
  );
}
