import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "../../../components/ui/index.js";

/**
 * Accessible message composer for simulated farmer–buyer relay.
 */
export default function MessageInput({ onSend, disabled = false }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2 pt-2 border-t border-border">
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
          placeholder={disabled ? "Offline — reconnect to send" : "Write a simulated message..."}
          className="w-full h-11 rounded-xl border border-border bg-surface px-3.5 text-[14px] text-on-surface placeholder:text-on-surface-variant/70"
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        disabled={disabled || !text.trim()}
        aria-label="Send message"
      >
        <Send size={17} aria-hidden="true" />
      </Button>
    </form>
  );
}
