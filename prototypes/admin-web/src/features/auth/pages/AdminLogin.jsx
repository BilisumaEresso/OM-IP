import { useNavigate } from "react-router";
import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES } from "../../../lib/constants.js";
import { resetDemoData } from "../../../lib/resetDemoData.js";

export default function AdminLogin() {
  const { signInAsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleEnterDemo = () => {
    signInAsAdmin();
    navigate("/dashboard");
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "var(--color-bg)"
      }}
    >
      <section className="ui-card" style={{ width: "min(100%, 448px)", display: "grid", gap: "18px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img src="/logo.svg" alt="" width={44} height={44} />
            <div>
              <h1 style={{ margin: 0, fontSize: "var(--text-xl)", color: "var(--color-ink)" }}>
                OmishGo Admin
              </h1>
              <p style={{ margin: "2px 0 0", fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                Web administration panel (Foundation shell)
              </p>
            </div>
          </div>
          <Badge variant="warning">DEMO</Badge>
        </div>

        <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.5 }}>
          {DEMO_DISCLOSURES.DEMO_MODE} Simulated sign-in is for academic demonstration only and is not a production security control.
        </p>

        <div style={{ display: "grid", gap: "10px" }}>
          <Button variant="primary" onClick={handleEnterDemo}>
            Enter Admin Demo Session (Mekdes Hailu)
          </Button>
          <Button variant="secondary" onClick={resetDemoData}>
            Reset Synthetic Demo Data
          </Button>
        </div>
      </section>
    </main>
  );
}
