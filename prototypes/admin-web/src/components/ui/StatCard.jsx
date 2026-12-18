import Badge from "./Badge.jsx";

export default function StatCard({
  label,
  value,
  badgeText = "",
  badgeVariant = "warning",
  tone = "default",
  action = null
}) {
  const valueColor =
    tone === "warning"
      ? "var(--color-warning)"
      : tone === "success"
        ? "var(--color-farmer)"
        : "var(--color-ink)";

  return (
    <article className="ui-card" style={{ display: "grid", gap: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
        <span style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--color-muted)" }}>{label}</span>
        {badgeText ? <Badge variant={badgeVariant}>{badgeText}</Badge> : null}
      </div>
      <strong style={{ fontSize: "var(--text-2xl)", lineHeight: 1.1, color: valueColor }}>{value}</strong>
      {action}
    </article>
  );
}
