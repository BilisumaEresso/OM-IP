import { Link, useNavigate } from "react-router";
import { HelpCircle, LogIn, RotateCcw, Store, Tractor, UserPlus } from "lucide-react";
import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, ROLES } from "../../../lib/constants.js";

export default function Welcome() {
  const { signInAsRole, signInByUserId, resetAllDemoData } = useAuth();
  const navigate = useNavigate();

  const enterApprovedRole = (role) => {
    signInAsRole(role);
    navigate(role === ROLES.FARMER ? "/farmer" : "/buyer");
  };

  const enterPendingSample = () => {
    signInByUserId("demo-farmer-pending");
    navigate("/pending-approval");
  };

  return (
    <div className="mobile-frame-canvas min-h-screen">
      <main className="auth-screen mobile-shell-frame">
      <div>
        <div className="auth-topbar">
          <div className="auth-topbar__left">
            <img src="/icons/omishgo.svg" alt="OmishGo emblem" width={40} height={40} />
            <div>
              <strong style={{ display: "block", fontSize: "1.125rem", color: "var(--color-ink)" }}>
                OmishGo
              </strong>
              <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                Agricultural Marketplace (English-only Demo)
              </span>
            </div>
          </div>
          <Badge variant="warning">DEMO</Badge>
        </div>

        <section style={{ marginTop: "24px" }}>
          <h1 style={{ margin: "0 0 10px", fontSize: "var(--text-2xl)", lineHeight: 1.15, color: "var(--color-ink)" }}>
            Direct agricultural trade for Farmers &amp; Eligible Buyers
          </h1>
          <p style={{ margin: 0, fontSize: "var(--text-base)", color: "var(--color-muted)", lineHeight: 1.55 }}>
            Enter immediately with a pre-approved synthetic persona or walk through role selection, registration, and
            approval status.
          </p>
        </section>

        <div style={{ display: "grid", gap: "12px", marginTop: "22px" }}>
          <button
            type="button"
            onClick={() => enterApprovedRole(ROLES.FARMER)}
            className="role-choice-card role-choice-card--farmer-active"
          >
            <span className="role-choice-card__icon" style={{ background: "var(--color-farmer)" }}>
              <Tractor size={22} aria-hidden="true" />
            </span>
            <span>
              <strong style={{ display: "block", fontSize: "var(--text-md)", color: "var(--color-ink)" }}>
                Enter as Demo Farmer
              </strong>
              <span style={{ display: "block", fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "4px" }}>
                Abebe Tadesse • Approved Farmer • Meki, East Shewa
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => enterApprovedRole(ROLES.BUYER)}
            className="role-choice-card role-choice-card--buyer-active"
          >
            <span className="role-choice-card__icon" style={{ background: "var(--color-buyer)" }}>
              <Store size={22} aria-hidden="true" />
            </span>
            <span>
              <strong style={{ display: "block", fontSize: "var(--text-md)", color: "var(--color-ink)" }}>
                Enter as Demo Eligible Buyer
              </strong>
              <span style={{ display: "block", fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "4px" }}>
                Hanna Girma • Approved Bulk Buyer • Adama
              </span>
            </span>
          </button>

          <button type="button" onClick={enterPendingSample} className="demo-chip-button" style={{ justifyContent: "center" }}>
            Preview Pending Approval Gate (Kifle Daba)
          </button>
        </div>

        <div style={{ display: "grid", gap: "10px", marginTop: "20px" }}>
          <Link to="/role-select">
            <Button variant="primary" fullWidth>
              <UserPlus size={16} aria-hidden="true" />
              <span>Register new demo account</span>
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" fullWidth>
              <LogIn size={16} aria-hidden="true" />
              <span>Log in with demo handle</span>
            </Button>
          </Link>
        </div>
      </div>

      <footer style={{ display: "grid", gap: "10px", marginTop: "28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <Link to="/help">
            <Button variant="outline" fullWidth>
              <HelpCircle size={16} aria-hidden="true" />
              <span>Help &amp; FAQ</span>
            </Button>
          </Link>
          <Button variant="secondary" fullWidth onClick={resetAllDemoData}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reset demo data</span>
          </Button>
        </div>
        <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--color-muted)", textAlign: "center", lineHeight: 1.45 }}>
          {DEMO_DISCLOSURES.DEMO_MODE} {DEMO_DISCLOSURES.DIRECT_PAYMENT}
        </p>
      </footer>
      </main>
    </div>
  );
}
