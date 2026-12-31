import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { HelpCircle, LogIn, RotateCcw, Store, Tractor, UserPlus } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, ROLES } from "../../../lib/constants.js";
import Onboarding from "./Onboarding.jsx";
import Splash from "./Splash.jsx";

export const ONBOARDING_STORAGE_KEY = "omishgo_mobile_onboarding_seen";

function hasSeenOnboarding() {
  try {
    return window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === "true";
  } catch {
    return true;
  }
}

function markOnboardingSeen() {
  try {
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, "true");
  } catch {
    // ignore storage errors in restricted contexts
  }
}

export default function Welcome() {
  const { signInAsRole, signInByUserId, resetAllDemoData } = useAuth();
  const navigate = useNavigate();

  // First-time visitors flow: Splash -> 3-step Onboarding -> Welcome
  const [stage, setStage] = useState(() => (hasSeenOnboarding() ? "welcome" : "splash"));

  if (stage === "splash") {
    return <Splash onContinue={() => setStage("onboarding")} />;
  }

  if (stage === "onboarding") {
    const finishIntro = () => {
      markOnboardingSeen();
      setStage("welcome");
    };
    return <Onboarding onComplete={finishIntro} onSkip={finishIntro} />;
  }

  const enterApprovedRole = (role) => {
    signInAsRole(role);
    navigate(role === ROLES.FARMER ? "/farmer" : "/buyer");
  };

  const enterPendingSample = () => {
    signInByUserId("demo-farmer-pending");
    navigate("/pending-approval");
  };

  const handleReplayIntro = () => {
    setStage("splash");
  };

  return (
    <div className="mobile-frame-canvas min-h-screen">
      <main className="auth-screen mobile-shell-frame flex flex-col justify-between gap-6 bg-canvas-warm">
        <div className="flex flex-col gap-5">
          {/* Brand Splash Hero (Stitch Splash) */}
          <section className="flex flex-col items-center text-center gap-3 pt-4">
            <div className="w-20 h-20 rounded-xl bg-surface border border-farmer-border shadow-md p-3 flex items-center justify-center">
              <img
                src="/icons/omishgo.svg"
                alt="OmishGo emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <h1 className="m-0 text-[28px] font-bold tracking-tight text-farmer-text-deep">
                OmishGo
              </h1>
              <p className="m-0 text-[15px] text-on-surface-variant leading-5 max-w-xs">
                Direct agricultural marketplace for Farmers &amp; Eligible Buyers.
              </p>
            </div>
          </section>

          {/* Role Quick-Entry Cards */}
          <div className="grid gap-2.5">
            <button
              type="button"
              onClick={() => enterApprovedRole(ROLES.FARMER)}
              className="w-full text-left bg-farmer-container border border-primary rounded-xl p-3.5 shadow-sm flex items-center gap-3 cursor-pointer hover:opacity-95 transition-opacity"
            >
              <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center flex-shrink-0">
                <Tractor size={22} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block text-[15px] font-semibold text-farmer-text-deep">
                  Enter as Demo Farmer
                </strong>
                <span className="block text-[12px] text-on-surface-variant truncate">
                  Abebe Tadesse • Approved Farmer • Meki
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => enterApprovedRole(ROLES.BUYER)}
              className="w-full text-left bg-buyer-container border border-buyer-border rounded-xl p-3.5 shadow-sm flex items-center gap-3 cursor-pointer hover:opacity-95 transition-opacity"
            >
              <span className="w-11 h-11 rounded-xl bg-buyer-primary text-white flex items-center justify-center flex-shrink-0">
                <Store size={22} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block text-[15px] font-semibold text-buyer-text-deep">
                  Enter as Demo Eligible Buyer
                </strong>
                <span className="block text-[12px] text-on-surface-variant truncate">
                  Hanna Girma • Approved Buyer • Adama
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={enterPendingSample}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-surface border border-border text-[13px] font-medium text-on-surface-variant hover:bg-surface-dim cursor-pointer"
            >
              Preview Pending Approval Gate (Kifle Daba)
            </button>
          </div>

          <div className="grid gap-2.5">
            <Link to="/role-select">
              <Button variant="primary" fullWidth>
                <UserPlus size={16} aria-hidden="true" />
                <span>Register new demo account</span>
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" fullWidth>
                <LogIn size={16} aria-hidden="true" />
                <span>Log in with demo handle</span>
              </Button>
            </Link>
          </div>
        </div>

        <footer className="grid gap-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <Link to="/help">
              <Button variant="outline" fullWidth>
                <HelpCircle size={16} aria-hidden="true" />
                <span>Help &amp; FAQ</span>
              </Button>
            </Link>
            <Button variant="outline" fullWidth onClick={resetAllDemoData}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>Reset demo data</span>
            </Button>
          </div>
          <p className="m-0 text-[11px] text-on-surface-variant text-center leading-4">
            {DEMO_DISCLOSURES.DEMO_MODE} {DEMO_DISCLOSURES.DIRECT_PAYMENT}
          </p>
          <button
            type="button"
            onClick={handleReplayIntro}
            className="mx-auto bg-transparent border-0 p-0 text-[12px] font-semibold text-primary hover:underline cursor-pointer"
          >
            Replay splash &amp; onboarding intro
          </button>
        </footer>
      </main>
    </div>
  );
}
