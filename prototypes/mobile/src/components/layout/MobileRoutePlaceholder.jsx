import PageContainer from "./PageContainer.jsx";
import Badge from "../ui/Badge.jsx";
import Card from "../ui/Card.jsx";
import DisclosureBanner from "../ui/DisclosureBanner.jsx";
import { DEMO_DISCLOSURES } from "../../lib/constants.js";

/**
 * Temporary placeholder view for scheduled M3/M4 routes inside the Stitch layout shell.
 */
export default function MobileRoutePlaceholder({
  eyebrow = "Foundation shell",
  title,
  description,
  requirementIds = "",
  milestone = "Milestone 3–4"
}) {
  return (
    <PageContainer eyebrow={eyebrow} title={title} description={description}>
      <div className="grid gap-3">
        <Card className="grid gap-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <strong className="text-[15px] text-on-surface">
              Screen workflow scheduled for {milestone}
            </strong>
            {requirementIds ? <Badge variant="info">{requirementIds}</Badge> : null}
          </div>
          <p className="m-0 text-[13px] leading-5 text-on-surface-variant">
            This route renders inside the Stitch role-themed layout shell with drawer navigation, docked white bottom tabs, and local synthetic repositories.
          </p>
        </Card>
        <DisclosureBanner text={DEMO_DISCLOSURES.DIRECT_PAYMENT} />
      </div>
    </PageContainer>
  );
}
