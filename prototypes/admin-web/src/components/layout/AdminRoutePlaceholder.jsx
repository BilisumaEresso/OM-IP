import PageContainer from "./PageContainer.jsx";
import Badge from "../ui/Badge.jsx";

export default function AdminRoutePlaceholder({
  title,
  description,
  requirementIds = "FR-03, FR-16, UC-02, UC-08",
  milestone = "Milestone 5"
}) {
  return (
    <PageContainer
      title={title}
      description={description}
      breadcrumbs={[{ label: "Admin", to: "/dashboard" }, { label: title }]}
      actions={<Badge variant="info">{milestone} pending</Badge>}
    >
      <section className="ui-card" style={{ display: "grid", gap: "10px" }}>
        <strong style={{ fontSize: "var(--text-base)", color: "var(--color-ink)" }}>
          Foundation shell verified
        </strong>
        <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.5 }}>
          This route is wired to the Admin layout, design tokens, and local synthetic repositories. Full interactive
          workflows for {title} ({requirementIds}) are scheduled for {milestone}.
        </p>
      </section>
    </PageContainer>
  );
}
