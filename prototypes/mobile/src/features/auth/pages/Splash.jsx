import { useEffect } from "react";

/**
 * Stitch Splash screen shown on initial launch before the 3-step onboarding carousel.
 * Tap anywhere or wait briefly to proceed automatically.
 */
export default function Splash({ onContinue }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onContinue?.();
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [onContinue]);

  return (
    <div className="mobile-frame-canvas min-h-screen">
      <main
        onClick={onContinue}
        className="mobile-shell-frame min-h-screen w-full px-4 py-8 flex flex-col items-center justify-between text-center bg-canvas-warm cursor-pointer"
      >
        <div className="pt-8">
          <span className="px-3.5 py-1 rounded-full bg-farmer-container text-on-farmer-container border border-farmer-border text-[12px] font-semibold">
            OmishGo • Agricultural Marketplace
          </span>
        </div>

        <section className="flex flex-col items-center gap-6 my-auto">
          <div className="w-28 h-28 rounded-xl bg-surface border border-farmer-border shadow-md p-4 flex items-center justify-center">
            <img
              src="/icons/omishgo.svg"
              alt="OmishGo emblem"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col items-center gap-2">
            <h1 className="m-0 text-[32px] font-bold leading-10 tracking-tight text-farmer-text-deep">
              OmishGo
            </h1>
            <p className="m-0 text-[15px] leading-6 text-on-surface-variant max-w-xs">
              Direct agricultural marketplace for Farmers and Eligible Buyers.
            </p>
          </div>
        </section>

        <footer className="w-full flex flex-col items-center gap-2.5 pb-4">
          <div className="w-32 h-1.5 rounded-full bg-farmer-container-subtle overflow-hidden">
            <div className="w-1/2 h-full rounded-full bg-primary animate-pulse" />
          </div>
          <p className="m-0 text-[13px] text-on-surface-variant">
            Loading workspace...
          </p>
        </footer>
      </main>
    </div>
  );
}
