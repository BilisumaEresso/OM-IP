import { useState } from "react";
import { ArrowRight, CheckCircle2, Circle, Store, Tractor } from "lucide-react";
import { Link, useNavigate } from "react-router";
import AuthTopBar from "../components/AuthTopBar.jsx";
import Button from "../../../components/ui/Button.jsx";
import { ROLES } from "../../../lib/constants.js";

const ROLE_OPTIONS = [
  {
    role: ROLES.FARMER,
    title: "Farmer",
    subtitle: "Free for farmers",
    description:
      "Publish produce listings in Kuntal (100 kg), save offline drafts, respond to order requests, and view market prices.",
    Icon: Tractor,
    accent: "var(--color-farmer)",
    activeClass: "role-choice-card--farmer-active"
  },
  {
    role: ROLES.BUYER,
    title: "Eligible Buyer",
    subtitle: "Bulk buyers • Approval required",
    description:
      "Search produce listings, message farmers directly, and submit order requests with manual pickup details.",
    Icon: Store,
    accent: "var(--color-buyer)",
    activeClass: "role-choice-card--buyer-active"
  }
];

export default function RoleSelect() {
  const [selectedRole, setSelectedRole] = useState(ROLES.FARMER);
  const navigate = useNavigate();

  const isBuyer = selectedRole === ROLES.BUYER;

  return (
    <main className="auth-screen">
      <div>
        <AuthTopBar backTo="/" backLabel="Back to welcome" />

        <section style={{ marginTop: "24px" }}>
          <h1 style={{ margin: "0 0 8px", fontSize: "var(--text-2xl)", lineHeight: 1.15, color: "var(--color-ink)" }}>
            How will you use OmishGo?
          </h1>
          <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.55 }}>
            Choose your role to register. New accounts remain pending until reviewed by an administrator.
          </p>
        </section>

        <div role="radiogroup" aria-label="Account role" style={{ display: "grid", gap: "12px", marginTop: "22px" }}>
          {ROLE_OPTIONS.map(({ role, title, subtitle, description, Icon, accent, activeClass }) => {
            const isSelected = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`role-choice-card ${isSelected ? activeClass : ""}`.trim()}
                onClick={() => setSelectedRole(role)}
              >
                <span className="role-choice-card__icon" style={{ background: accent }}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                    <strong style={{ fontSize: "var(--text-md)", color: "var(--color-ink)" }}>{title}</strong>
                    {isSelected ? (
                      <CheckCircle2 size={20} color={accent} aria-hidden="true" />
                    ) : (
                      <Circle size={20} color="#64748b" aria-hidden="true" />
                    )}
                  </span>
                  <span style={{ display: "block", fontSize: "var(--text-xs)", fontWeight: 700, color: accent, marginTop: "2px" }}>
                    {subtitle}
                  </span>
                  <span style={{ display: "block", fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "6px", lineHeight: 1.45 }}>
                    {description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: "grid", gap: "10px", marginTop: "28px" }}>
        <Button
          variant={isBuyer ? "buyer" : "primary"}
          fullWidth
          onClick={() => navigate(`/register?role=${selectedRole}`)}
        >
          <span>Continue as {isBuyer ? "Eligible Buyer" : "Farmer"}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>

        <Link to="/login">
          <Button variant="secondary" fullWidth>
            Already have an account? Log in
          </Button>
        </Link>
      </div>
    </main>
  );
}
