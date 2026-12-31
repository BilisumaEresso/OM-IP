import { useMemo, useState } from "react";
import { CheckCircle2, MessageSquare } from "lucide-react";
import { Link, useParams } from "react-router";
import {
  Button,
  EmptyState,
  Input,
  Textarea,
  Toast
} from "../../../components/ui/index.js";
import { messageRepository } from "../../../data/repositories/message.repository.js";
import { notificationRepository } from "../../../data/repositories/notification.repository.js";
import { orderRepository } from "../../../data/repositories/order.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { ORDER_STATUSES, ROLES } from "../../../lib/constants.js";
import { canTransitionOrderStatus } from "../../../lib/validators.js";
import OrderSummary from "../components/OrderSummary.jsx";

export default function OrderDetails() {
  const { orderId } = useParams();
  const { session } = useAuth();
  const role = session?.role === ROLES.FARMER ? ROLES.FARMER : ROLES.BUYER;
  const isFarmer = role === ROLES.FARMER;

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

  const conversationId = useMemo(() => {
    if (!order) return null;
    const match = messageRepository
      .getAll()
      .find(
        (m) =>
          m.farmerId === order.farmerId &&
          m.buyerId === order.buyerId &&
          (!m.listingId || m.listingId === order.listingId)
      );
    return match?.conversationId ?? null;
  }, [order]);

  if (!order || !isParticipant) {
    return (
      <div className="page-container">
        <EmptyState
          title="Order not found"
          description="This order request does not exist or belongs to another demo account."
          action={
            <Link to={isFarmer ? "/farmer/orders" : "/buyer/orders"}>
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

  const messagesPath = isFarmer ? "/farmer/messages" : "/buyer/messages";
  const messageTarget = conversationId ? `${messagesPath}/${conversationId}` : messagesPath;

  function applyUpdate(nextStatus, extra = {}, notifyTitle = "Order updated", notifyMessage = "") {
    const today = new Date().toISOString().slice(0, 10);
    const updated = orderRepository.update(order.id, {
      status: nextStatus,
      updatedAt: today,
      ...extra
    });
    if (!updated) return;
    setOrder(updated);

    const recipientId = isFarmer ? order.buyerId : order.farmerId;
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
    <div className="page-container grid gap-4 pb-24">
      <h1 className="sr-only">Order Details</h1>

      <OrderSummary order={order} role={role} />

      {isFarmer ? (
        <section className="flex flex-col gap-2.5 pt-1">
          {canAccept ? (
            <button
              type="button"
              onClick={() =>
                applyUpdate(
                  ORDER_STATUSES.ACCEPTED,
                  { agreedPriceETB: order.proposedPriceETB ?? order.askingPriceETB },
                  "Order accepted",
                  `${order.id} (${order.product}) terms were accepted. Coordinate payment and transport directly.`
                )
              }
              className="w-full min-h-[48px] px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white border-0 text-[14px] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>Accept request</span>
            </button>
          ) : null}

          {canPropose || canReject ? (
            <div className="grid grid-cols-2 gap-2.5">
              {canPropose ? (
                <button
                  type="button"
                  onClick={() => setShowProposeForm((prev) => !prev)}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-surface hover:bg-surface-dim text-on-surface border border-border text-[14px] font-semibold cursor-pointer"
                >
                  {showProposeForm ? "Cancel proposal" : "Propose changes"}
                </button>
              ) : null}
              {canReject ? (
                <button
                  type="button"
                  onClick={() =>
                    applyUpdate(
                      ORDER_STATUSES.REJECTED,
                      {},
                      "Order declined",
                      `${order.id} (${order.product}) was declined by the farmer.`
                    )
                  }
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-error hover:opacity-90 text-white border-0 text-[14px] font-semibold cursor-pointer"
                >
                  Decline request
                </button>
              ) : null}
            </div>
          ) : null}

          {showProposeForm ? (
            <form
              onSubmit={handleProposeSubmit}
              className="grid gap-3 rounded-xl bg-surface p-4 border border-border shadow-sm"
            >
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
        </section>
      ) : (
        <section className="flex flex-col gap-2.5 pt-1">
          {canAccept ? (
            <Button
              variant="buyer"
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
              <span>Accept proposed terms</span>
            </Button>
          ) : null}

          {canClose ? (
            <Button
              variant="buyer"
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

          <div className={`grid gap-2.5 ${canWithdraw ? "grid-cols-2" : "grid-cols-1"}`}>
            <Link
              to={messageTarget}
              className="min-h-[48px] px-3 py-2 rounded-lg bg-buyer-primary hover:bg-buyer-secondary text-white inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold"
            >
              <MessageSquare size={17} aria-hidden="true" />
              <span>Message farmer</span>
            </Link>
            {canWithdraw ? (
              <button
                type="button"
                onClick={() =>
                  applyUpdate(
                    ORDER_STATUSES.WITHDRAWN,
                    {},
                    "Order withdrawn",
                    `${order.id} (${order.product}) was withdrawn by the buyer.`
                  )
                }
                className="min-h-[48px] px-3 py-2 rounded-lg bg-surface hover:bg-surface-dim text-on-surface border border-border text-[14px] font-semibold cursor-pointer"
              >
                Withdraw request
              </button>
            ) : null}
          </div>
        </section>
      )}

      {toast ? <Toast message={toast} onClose={() => setToast("")} /> : null}
    </div>
  );
}
