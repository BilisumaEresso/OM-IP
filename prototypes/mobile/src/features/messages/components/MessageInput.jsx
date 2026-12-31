import { useState } from "react";
import { Send } from "lucide-react";

/**
 * Stitch-aligned plain pill message composer for simulated farmer–buyer relay.
 */
export default function MessageInput({ onSend, disabled = false, role = "buyer" }) {
  const [text, setText] = useState("");
  const buttonTone =
    role === "farmer"
      ? "bg-primary hover:bg-primary-hover"
      : "bg-buyer-primary hover:bg-buyer-secondary";

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 pt-3 border-t border-border"
    >
      <div className="flex-1 min-w-0">
        <label htmlFor="chat-message-input" className="sr-only">
          Write a message
        </label>
        <input
          id="chat-message-input"
          name="messageText"
          type="text"
          value={text}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          placeholder={disabled ? "Offline — reconnect to send" : "Write a message..."}
          className="min-h-[44px] w-full rounded-full bg-surface-container border border-border px-4 text-[15px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary"
        />
      </div>
      <button
        type="submit"
        disabled={disabled || !text.trim()}
        aria-label="Send message"
        className={`min-h-[44px] min-w-[44px] rounded-full text-white border-0 flex items-center justify-center flex-shrink-0 cursor-pointer disabled:opacity-50 ${buttonTone}`}
      >
        <Send size={19} aria-hidden="true" />
      </button>
    </form>
  );
}
