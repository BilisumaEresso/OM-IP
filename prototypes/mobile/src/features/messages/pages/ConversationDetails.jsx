import { useEffect, useMemo, useState } from "react";
import { PhoneCall } from "lucide-react";
import { Link, useParams } from "react-router";
import { Button, EmptyState } from "../../../components/ui/index.js";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { messageRepository } from "../../../data/repositories/message.repository.js";
import { notificationRepository } from "../../../data/repositories/notification.repository.js";
import { userRepository } from "../../../data/repositories/user.repository.js";
import { useAuth, useConnectivity } from "../../../hooks/useAuth.js";
import { ROLES } from "../../../lib/constants.js";
import MessageBubble from "../components/MessageBubble.jsx";
import MessageInput from "../components/MessageInput.jsx";

export default function ConversationDetails() {
  const { conversationId } = useParams();
  const { session } = useAuth();
  const { isOnline } = useConnectivity();
  const role = session?.role === ROLES.FARMER ? ROLES.FARMER : ROLES.BUYER;
  const backPath = role === ROLES.FARMER ? "/farmer/messages" : "/buyer/messages";

  const [messages, setMessages] = useState(() =>
    messageRepository
      .getAll()
      .filter((item) => item.conversationId === conversationId)
      .sort((a, b) => String(a.sentAt).localeCompare(String(b.sentAt)))
  );

  const isParticipant = useMemo(
    () =>
      messages.length > 0 &&
      messages.some((m) => m.farmerId === session?.userId || m.buyerId === session?.userId),
    [messages, session?.userId]
  );

  // Mark incoming messages as read in localStorage when opened
  useEffect(() => {
    if (!isParticipant || !session?.userId) return;
    for (const msg of messages) {
      if (msg.senderId !== session.userId && !msg.readStatus) {
        messageRepository.update(msg.id, { readStatus: true });
      }
    }
  }, [isParticipant, messages, session?.userId]);

  if (!messages.length || !isParticipant) {
    return (
      <div className="page-container">
        <EmptyState
          title="Conversation not found"
          description="This thread does not exist or belongs to another demo account."
          action={
            <Link to={backPath}>
              <Button variant="primary">Back to Messages</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const first = messages[0];
  const counterpartyId = role === ROLES.FARMER ? first.buyerId : first.farmerId;
  const counterparty = userRepository.getById(counterpartyId);
  const listing = first.listingId ? listingRepository.getById(first.listingId) : null;

  function handleSend(text) {
    const sent = messageRepository.create({
      conversationId,
      listingId: first.listingId,
      farmerId: first.farmerId,
      buyerId: first.buyerId,
      senderId: session.userId,
      senderName: session.displayName || (role === ROLES.FARMER ? "Farmer" : "Eligible Buyer"),
      text,
      sentAt: new Date().toISOString(),
      readStatus: false
    });

    notificationRepository.create({
      recipientId: counterpartyId,
      type: "message",
      title: "New message",
      message: `${session.displayName || "Participant"} sent a message${listing ? ` about ${listing.product}` : ""}.`,
      createdAt: new Date().toISOString(),
      readStatus: false,
      relatedRecordId: conversationId
    });

    setMessages((prev) => [...prev, sent]);
  }

  return (
    <div className="page-container flex flex-col gap-3.5 pb-24">
      <h1 className="sr-only">Conversation Details</h1>

      {/* Counterparty Header Summary (Stitch Chat) */}
      <section className="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-2">
        <div className="min-w-0 grid gap-0.5">
          <h2 className="m-0 text-[16px] font-semibold text-on-surface truncate">
            {counterparty?.displayName || (role === ROLES.FARMER ? "Eligible Buyer" : "Farmer")}
          </h2>
          {listing ? (
            <p className="m-0 text-[12px] text-on-surface-variant truncate">
              {listing.product} • {listing.location}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
              role === ROLES.FARMER
                ? "bg-buyer-container text-buyer-text-deep border-buyer-border"
                : "bg-farmer-container text-farmer-text-deep border-farmer-border"
            }`}
          >
            {role === ROLES.FARMER ? "Buyer" : "Farmer"}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-on-surface-variant bg-surface-dim px-2 py-1 rounded-full border border-border">
            <PhoneCall size={12} aria-hidden="true" />
            <span>Phone fallback</span>
          </span>
        </div>
      </section>

      {/* Subtle Direct Payment Notice (Stitch Chat) */}
      <div className="rounded-xl bg-surface-dim border border-border px-3 py-2 text-center">
        <p className="m-0 text-[12px] text-on-surface-variant">
          Payment is arranged directly between farmer and buyer outside OmishGo.
        </p>
      </div>

      {/* Thread Bubbles */}
      <div className="flex flex-col gap-3 py-1" aria-label="Message thread">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isOwn={msg.senderId === session?.userId}
            role={role}
          />
        ))}
      </div>

      <MessageInput onSend={handleSend} disabled={!isOnline} role={role} />
    </div>
  );
}
