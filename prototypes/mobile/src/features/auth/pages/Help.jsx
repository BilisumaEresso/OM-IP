import { ArrowLeft, Info } from "lucide-react";
import { useNavigate } from "react-router";
import Badge from "../../../components/ui/Badge.jsx";
import { DEMO_DISCLOSURES } from "../../../lib/constants.js";

const FAQ_ITEMS = [
  {
    question: "How does account approval work?",
    answer:
      "New Farmer and Eligible Buyer accounts start in Pending approval. An administrator reviews your details before marketplace listings, search, and messaging unlock."
  },
  {
    question: "How are payments handled?",
    answer:
      "Payment is arranged and settled directly between farmer and buyer outside OmishGo. OmishGo does not process, hold, or guarantee funds."
  },
  {
    question: "How are produce quantities and minimums checked?",
    answer:
      "Quantities use Kuntal (100 kg). Requested order quantities must satisfy both the product-specific platform minimum and the farmer-set minimum, and must not exceed available quantity."
  },
  {
    question: "How is transport coordinated?",
    answer:
      "Farmers and buyers coordinate transport manually using pickup location, destination, preferred date, and order notes. OmishGo does not assign drivers or provide live GPS tracking."
  },
  {
    question: "Can I save listings offline?",
    answer:
      "Yes. Unpublished listings appear in My drafts with a Draft, not yet published badge and a Waiting to sync badge until you are online."
  },
  {
    question: "What do price chips mean?",
    answer:
      "Prices are kept distinct as Market-observed, Listing (asking), or Completed order alongside their source, date, location, and Kuntal unit."
  }
];

export default function Help({ embedded = false }) {
  const navigate = useNavigate();

  return (
    <div className={embedded ? undefined : "mobile-frame-canvas min-h-screen"}>
      <main
        className={embedded ? "page-container" : "auth-screen mobile-shell-frame"}
        style={embedded ? undefined : { justifyContent: "flex-start" }}
      >
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {!embedded ? (
            <button type="button" className="icon-button" aria-label="Go back" onClick={() => navigate(-1)}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
          ) : null}
          <h1 style={{ margin: 0, fontSize: "var(--text-xl)", color: "var(--color-ink)" }}>
            Help &amp; FAQ
          </h1>
        </div>
        <Badge variant="warning">DEMO</Badge>
      </header>

      <div className="info-banner" style={{ marginBottom: "16px" }}>
        <Info size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
        <span>{DEMO_DISCLOSURES.DEMO_MODE} English-only semester prototype.</span>
      </div>

      <div style={{ display: "grid", gap: "12px" }}>
        {FAQ_ITEMS.map((item) => (
          <article key={item.question} className="ui-card" style={{ display: "grid", gap: "6px" }}>
            <h2 style={{ margin: 0, fontSize: "var(--text-md)", color: "var(--color-ink)" }}>
              {item.question}
            </h2>
            <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.55 }}>
              {item.answer}
            </p>
          </article>
        ))}
      </div>
      </main>
    </div>
  );
}
