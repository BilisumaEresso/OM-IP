import { formatDate } from "../../../lib/formatters.js";

/**
 * Single chat bubble differentiating outgoing vs incoming messages.
 */
export default function MessageBubble({ message, isOwn = false, role = "buyer" }) {
  const ownColor =
    role === "farmer"
      ? "bg-primary text-white"
      : "bg-buyer-primary text-white";

  return (
    <div className={`flex flex-col ${isOwn ? "items-end" : "items-start"} gap-1`}>
      <span className="text-[11px] text-on-surface-variant px-1">
        {isOwn ? "You" : message.senderName}
      </span>
      <div
        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-5 shadow-xs ${
          isOwn
            ? `${ownColor} rounded-br-sm`
            : "bg-surface border border-border text-on-surface rounded-bl-sm"
        }`}
      >
        <p className="m-0 break-words">{message.text}</p>
      </div>
      <span className="text-[10px] text-on-surface-variant px-1">
        {formatDate(message.sentAt)}
      </span>
    </div>
  );
}
