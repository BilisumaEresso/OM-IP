import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const SLIDES = [
  {
    key: "direct-harvest",
    image: "/images/onboard-farmer.jpg",
    alt: "Ethiopian farmer checking produce listings on OmishGo",
    heroBg: "bg-farmer-container-subtle",
    brandText: "text-primary",
    headingText: "text-farmer-text-deep",
    dotColor: "bg-primary",
    ctaBg: "bg-primary hover:bg-primary-hover",
    title: "Sell Your Harvest Directly",
    description:
      "List your crops in minutes and reach approved bulk buyers across Ethiopia with no middlemen.",
    ctaLabel: "Continue",
    showSkip: true
  },
  {
    key: "fresh-produce",
    image: "/images/onboard-market.jpg",
    alt: "Ethiopian buyer browsing fresh farm produce on OmishGo",
    heroBg: "bg-buyer-container-subtle",
    brandText: "text-buyer-primary",
    headingText: "text-buyer-text-deep",
    dotColor: "bg-buyer-primary",
    ctaBg: "bg-buyer-primary hover:bg-buyer-secondary",
    title: "Browse Fresh from the Farm",
    description:
      "Compare regional market prices and request fresh produce directly from approved local farmers.",
    ctaLabel: "Continue",
    showSkip: true
  },
  {
    key: "transparent-orders",
    image: "/images/onboard-track.jpg",
    alt: "Direct farm-to-buyer order coordination on OmishGo",
    heroBg: "bg-farmer-container-subtle",
    brandText: "text-primary",
    headingText: "text-farmer-text-deep",
    dotColor: "bg-primary",
    ctaBg: "bg-primary hover:bg-primary-hover",
    title: "Direct Orders, Clear Prices",
    description:
      "Agree on quantities, manual pickup routes, and direct payment directly between farmer and buyer.",
    ctaLabel: "Get Started",
    showSkip: false
  }
];

/**
 * 3-step Stitch editorial onboarding flow matching:
 * Onboarding 1: Direct Harvest -> Onboarding 2: Fresh Produce -> Onboarding 3: Transparent Orders.
 */
export default function Onboarding({ onComplete, onSkip }) {
  const [stepIndex, setStepIndex] = useState(0);
  const slide = SLIDES[stepIndex];
  const isLast = stepIndex === SLIDES.length - 1;

  function handleNext() {
    if (isLast) {
      onComplete?.();
      return;
    }
    setStepIndex((prev) => prev + 1);
  }

  return (
    <div className="mobile-frame-canvas min-h-screen">
      <div className="mobile-shell-frame min-h-screen w-full flex flex-col justify-between bg-surface">
        {/* Top Editorial Illustration Hero */}
        <section className={`relative w-full h-[430px] rounded-b-3xl overflow-hidden shadow-sm ${slide.heroBg}`}>
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-surface/95 border border-border shadow-sm inline-flex items-center gap-1.5">
              <img src="/icons/omishgo.svg" alt="" className="w-5 h-5 object-contain" />
              <span className={`text-[12px] font-semibold ${slide.brandText}`}>OmishGo</span>
            </span>

            {slide.showSkip ? (
              <button
                type="button"
                onClick={onSkip ?? onComplete}
                className="min-h-[36px] px-4 py-1 rounded-full bg-surface/95 hover:bg-surface border border-border shadow-sm text-[12px] font-semibold text-on-surface cursor-pointer"
              >
                Skip
              </button>
            ) : null}
          </div>
        </section>

        {/* Bottom Content & Controls */}
        <main className="flex-1 px-6 pt-6 pb-8 flex flex-col items-center justify-between text-center gap-6">
          <div className="flex flex-col items-center gap-2 max-w-xs">
            <h1 className={`m-0 text-[28px] font-bold leading-9 tracking-tight ${slide.headingText}`}>
              {slide.title}
            </h1>
            <p className="m-0 text-[15px] leading-6 text-on-surface-variant">
              {slide.description}
            </p>
          </div>

          <div className="w-full flex flex-col items-center gap-4">
            {/* Step Indicator */}
            <div
              className="flex items-center justify-center gap-1.5"
              aria-label={`Step ${stepIndex + 1} of ${SLIDES.length}`}
            >
              {SLIDES.map((s, idx) => (
                <button
                  key={s.key}
                  type="button"
                  aria-label={`Go to step ${idx + 1}`}
                  onClick={() => setStepIndex(idx)}
                  className={`h-2 rounded-full border-0 p-0 cursor-pointer transition-all ${
                    idx === stepIndex ? `w-7 ${slide.dotColor}` : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className={`w-full min-h-[52px] px-4 py-2 rounded-xl text-white shadow-sm border-0 inline-flex items-center justify-center gap-1.5 text-[15px] font-semibold cursor-pointer ${slide.ctaBg}`}
            >
              <span>{slide.ctaLabel}</span>
              <ArrowRight size={19} aria-hidden="true" />
            </button>

            {isLast ? (
              <Link
                to="/login"
                onClick={() => onComplete?.()}
                className="text-[13px] font-semibold text-on-surface-variant hover:text-primary"
              >
                Already have an account? Sign in
              </Link>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
