import PageContainer from "./PageContainer.jsx";
import Badge from "../ui/Badge.jsx";
import { DEMO_DISCLOSURES } from "../../lib/constants.js";

export default function MobileRoutePlaceholder({
  eyebrow = "Foundation shell",
  title,
  description,
  requirementIds = "",
  milestone = "Milestone 2–4"
}) {
  return (
    <PageContainer eyebrow={eyebrow} title={title} description={description}>
      <section className="ui-card" style={{ display: "grid", gap: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
          <strong style={{ fontSize: "var(--text-base)", color: "var(--color-ink)" }}>
            Screen workflow scheduled for {milestone}
          </strong>
          {requirementIds ? <Badge variant="info">{requirementIds}</Badge> : null}
        </div>
        <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.5 }}>
          This route uses the M1 role-themed layout, white docked bottom navigation, and synthetic localStorage repositories.
        </p>
        <div className="info-banner">
          <span>{DEMO_DISCLOSURES.DIRECT_PAYMENT}</span>
        </div>
      </section>
    </PageContainer>
  );
}
