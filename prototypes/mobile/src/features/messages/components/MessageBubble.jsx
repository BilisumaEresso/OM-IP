import { formatDate } from "../../../lib/formatters.js";

/**
 * Stitch-aligned chat bubble differentiating outgoing vs incoming messages.
 */
export default function MessageBubble({ message, isOwn = false, role = "buyer" }) {
  const ownColor =
    role === "farmer"
      ? "bg-primary text-white"
      : "bg-buyer-primary text-white";

  return (
    <div className={`flex flex-col ${isOwn ? "items-end self-end" : "items-start"} gap-1 max-w-[85%]`}>
      <div
        className={`rounded-2xl px-4 py-2.5 text-[15px] leading-[22px] shadow-sm ${
          isOwn
            ? `${ownColor} rounded-tr-sm`
            : "bg-surface border border-border text-on-surface rounded-tl-sm"
        }`}
      >
        <p className="m-0 break-words">{message.text}</p>
      </div>
      <span className="text-[11px] font-medium text-on-surface-variant px-1">
        {isOwn ? "You" : message.senderName} • {formatDate(message.sentAt)}
      </span>
    </div>
  );
}
