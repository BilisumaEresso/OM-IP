import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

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
      <div className={embedded ? "page-container pb-24" : "mobile-shell-frame flex flex-col min-h-screen bg-canvas-warm"}>
        {!embedded ? (
          <header className="sticky top-0 z-40 h-16 px-4 bg-primary text-white rounded-b-2xl shadow-md flex items-center gap-2">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => navigate(-1)}
              className="min-h-[44px] min-w-[44px] -ml-2 rounded-full bg-transparent border-0 text-white flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <h1 className="m-0 text-[18px] font-semibold text-white truncate">
              Help &amp; FAQ
            </h1>
          </header>
        ) : (
          <h1 className="sr-only">Help &amp; FAQ</h1>
        )}

        <main className={embedded ? "grid gap-3" : "flex-1 px-4 py-4 grid gap-3 content-start"}>
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-1"
            >
              <h2 className="m-0 text-[16px] font-semibold text-on-surface">
                {item.question}
              </h2>
              <p className="m-0 text-[13px] text-on-surface-variant leading-5">
                {item.answer}
              </p>
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
