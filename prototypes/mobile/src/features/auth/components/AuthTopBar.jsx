import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import Badge from "../../../components/ui/Badge.jsx";

export default function AuthTopBar({ backTo = null, backLabel = "Go back" }) {
  const navigate = useNavigate();

  return (
    <header className="auth-topbar">
      <div className="auth-topbar__left">
        {backTo ? (
          <button
            type="button"
            className="icon-button"
            aria-label={backLabel}
            onClick={() => navigate(backTo)}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
        ) : null}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img src="/icons/omishgo.svg" alt="" width={36} height={36} />
          <strong style={{ fontSize: "1.05rem", color: "var(--color-ink)" }}>OmishGo</strong>
        </div>
      </div>
      <Badge variant="warning">DEMO</Badge>
    </header>
  );
}
