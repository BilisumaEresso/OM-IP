import { useMemo } from "react";
import { ChevronRight, MessageSquare } from "lucide-react";
import { Link } from "react-router";
import { Badge, Card, DisclosureBanner, EmptyState } from "../../../components/ui/index.js";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { messageRepository } from "../../../data/repositories/message.repository.js";
import { userRepository } from "../../../data/repositories/user.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { ROLES } from "../../../lib/constants.js";
import { formatDate } from "../../../lib/formatters.js";

export default function Conversations() {
  const { session } = useAuth();
  const isFarmer = session?.role === ROLES.FARMER;
  const basePath = isFarmer ? "/farmer/messages" : "/buyer/messages";

  const threads = useMemo(() => {
    const allMessages = messageRepository.getAll();
    const myMessages = allMessages.filter(
      (item) => item.farmerId === session?.userId || item.buyerId === session?.userId
    );

    const grouped = new Map();
    for (const msg of myMessages) {
      if (!grouped.has(msg.conversationId)) {
        grouped.set(msg.conversationId, []);
      }
      grouped.get(msg.conversationId).push(msg);
    }

    return [...grouped.entries()]
      .map(([conversationId, list]) => {
        const sorted = [...list].sort((a, b) => String(a.sentAt).localeCompare(String(b.sentAt)));
        const latest = sorted[sorted.length - 1];
        const counterpartyId = isFarmer ? latest.buyerId : latest.farmerId;
        const counterparty = userRepository.getById(counterpartyId);
        const listing = latest.listingId ? listingRepository.getById(latest.listingId) : null;
        const unreadCount = sorted.filter(
          (m) => m.senderId !== session?.userId && !m.readStatus
        ).length;

        return {
          conversationId,
          counterpartyName: counterparty?.displayName || (isFarmer ? "Eligible Buyer" : "Farmer"),
          listingProduct: listing?.product || "",
          latest,
          unreadCount
        };
      })
      .sort((a, b) => String(b.latest.sentAt).localeCompare(String(a.latest.sentAt)));
  }, [isFarmer, session?.userId]);

  return (
    <div className="page-container grid gap-4">
      <div className="grid gap-1">
        <h1 className="m-0 text-[22px] font-bold tracking-tight text-on-surface">Messages</h1>
        <p className="m-0 text-[13px] text-on-surface-variant">
          Simulated farmer–buyer relay ({threads.length} conversation{threads.length === 1 ? "" : "s"})
        </p>
      </div>

      <DisclosureBanner title="Simulated messaging">
        Messages stay in this browser for demonstration. No real SMS or phone calls are sent, and no payment/escrow is processed inside chat.
      </DisclosureBanner>

      {threads.length === 0 ? (
        <EmptyState
          title="No conversations yet"
          description="Messages about bulk listings and order requests will appear here."
          icon={MessageSquare}
        />
      ) : (
        <div className="grid gap-2.5">
          {threads.map((thread) => {
            const initial = thread.counterpartyName.trim().charAt(0).toUpperCase() || "?";
            return (
              <Link
                key={thread.conversationId}
                to={`${basePath}/${thread.conversationId}`}
                className="block"
              >
                <Card
                  as="article"
                  interactive
                  className="flex items-start gap-3 rounded-xl border border-outline-variant/60 p-3.5"
                >
                  <div
                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-white ${
                      isFarmer ? "bg-farmer-primary" : "bg-buyer-primary"
                    }`}
                    aria-hidden="true"
                  >
                    {initial}
                  </div>
                  <div className="min-w-0 flex-1 grid gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="m-0 text-[15px] font-semibold text-on-surface truncate">
                          {thread.counterpartyName}
                        </h2>
                        {thread.listingProduct ? (
                          <p className="m-0 text-[12px] text-on-surface-variant truncate">
                            Re: {thread.listingProduct}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {thread.unreadCount > 0 ? (
                          <Badge tone="warning">{thread.unreadCount} unread</Badge>
                        ) : null}
                        <ChevronRight size={16} className="text-on-surface-variant" aria-hidden="true" />
                      </div>
                    </div>
                    <p className="m-0 text-[13px] text-on-surface-variant truncate">
                      {thread.latest.text}
                    </p>
                    <span className="text-[11px] text-on-surface-variant">
                      {formatDate(thread.latest.sentAt)}
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
