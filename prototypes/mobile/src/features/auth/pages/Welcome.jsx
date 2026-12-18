import { useNavigate } from "react-router";
import { RotateCcw, Store, Tractor } from "lucide-react";
import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, ROLES } from "../../../lib/constants.js";
import { resetDemoData } from "../../../lib/resetDemoData.js";

export default function Welcome() {
  const { signInAsRole } = useAuth();
  const navigate = useNavigate();

  const enterRole = (role) => {
    signInAsRole(role);
    navigate(role === ROLES.FARMER ? "/farmer" : "/buyer");
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "100vh",
        maxWidth: "520px",
        margin: "0 auto",
        padding: "24px 18px 32px"
      }}
    >
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img src="/icons/omishgo.svg" alt="OmishGo emblem" width={40} height={40} />
            <div>
              <strong style={{ display: "block", fontSize: "1.125rem", color: "var(--color-ink)" }}>
                OmishGo
              </strong>
              <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                English-only semester prototype
              </span>
            </div>
          </div>
          <Badge variant="warning">DEMO</Badge>
        </div>

        <section style={{ marginTop: "32px" }}>
          <h1 style={{ margin: "0 0 10px", fontSize: "var(--text-2xl)", lineHeight: 1.15, color: "var(--color-ink)" }}>
            Direct agricultural marketplace for Farmers &amp; Eligible Buyers
          </h1>
          <p style={{ margin: 0, fontSize: "var(--text-base)", color: "var(--color-muted)", lineHeight: 1.55 }}>
            Foundation milestone shell. Choose a synthetic demo persona below to inspect the role-themed mobile
            navigation, offline mode toggle, and reusable UI primitives.
          </p>
        </section>

        <div style={{ display: "grid", gap: "12px", marginTop: "24px" }}>
          <button
            type="button"
            onClick={() => enterRole(ROLES.FARMER)}
            className="ui-card"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              textAlign: "left",
              minHeight: "84px",
              borderColor: "var(--color-farmer)",
              background: "var(--color-farmer-soft)"
            }}
          >
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "var(--color-farmer)",
                color: "#fff",
                flexShrink: 0
              }}
            >
              <Tractor size={22} aria-hidden="true" />
            </span>
            <span>
              <strong style={{ display: "block", fontSize: "var(--text-md)", color: "var(--color-ink)" }}>
                Enter as Demo Farmer
              </strong>
              <span style={{ display: "block", fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "4px" }}>
                Abebe Tadesse • Meki, East Shewa (Forest green surface)
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => enterRole(ROLES.BUYER)}
            className="ui-card"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              textAlign: "left",
              minHeight: "84px",
              borderColor: "var(--color-buyer)",
              background: "var(--color-buyer-soft)"
            }}
          >
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "var(--color-buyer)",
                color: "#fff",
                flexShrink: 0
              }}
            >
              <Store size={22} aria-hidden="true" />
            </span>
            <span>
              <strong style={{ display: "block", fontSize: "var(--text-md)", color: "var(--color-ink)" }}>
                Enter as Demo Eligible Buyer
              </strong>
              <span style={{ display: "block", fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "4px" }}>
                Hanna Girma • Adama (Trust blue surface)
              </span>
            </span>
          </button>
        </div>
      </div>

      <footer style={{ display: "grid", gap: "12px", marginTop: "28px" }}>
        <Button variant="secondary" fullWidth onClick={resetDemoData}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>Reset Synthetic Demo Data</span>
        </Button>
        <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--color-muted)", textAlign: "center", lineHeight: 1.45 }}>
          {DEMO_DISCLOSURES.DEMO_MODE} {DEMO_DISCLOSURES.DIRECT_PAYMENT}
        </p>
      </footer>
    </main>
  );
}
