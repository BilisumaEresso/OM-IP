import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

export default function Breadcrumb({ items = [] }) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: "12px" }}>
      <ol
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "6px",
          listStyle: "none",
          margin: 0,
          padding: 0,
          fontSize: "var(--text-xs)",
          color: "var(--color-muted)"
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              {idx > 0 ? <ChevronRight size={13} aria-hidden="true" /> : null}
              {item.to && !isLast ? (
                <Link to={item.to} style={{ fontWeight: 600, color: "var(--color-farmer)" }}>
                  {item.label}
                </Link>
              ) : (
                <span style={{ fontWeight: isLast ? 700 : 500, color: isLast ? "var(--color-ink)" : "inherit" }}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
