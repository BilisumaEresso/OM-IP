import { Inbox } from "lucide-react";

export default function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action = null
}) {
  return (
    <section className="ui-empty-state" aria-live="polite">
      <Icon size={28} color="#475569" aria-hidden="true" />
      <div>
        <h2 style={{ margin: "0 0 6px", fontSize: "1rem", color: "var(--color-ink)" }}>{title}</h2>
        {description ? (
          <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--color-muted)" }}>
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </section>
  );
}
