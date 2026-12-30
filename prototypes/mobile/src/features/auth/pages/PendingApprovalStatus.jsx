import { useState } from "react";
import { CheckCircle2, Clock, HelpCircle, LogOut, RefreshCw, ShieldCheck, XCircle } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router";
import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import { ACCOUNT_STATUSES, ROLE_LABELS, ROLES } from "../../../lib/constants.js";
import AuthTopBar from "../components/AuthTopBar.jsx";

export default function PendingApprovalStatus() {
  const { session, refreshSession, simulateApproval, signOut } = useAuth();
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState("");

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  const isApproved = session.status === ACCOUNT_STATUSES.APPROVED;
  const isRejected = session.status === ACCOUNT_STATUSES.REJECTED;
  const dashboardPath = session.role === ROLES.FARMER ? "/farmer" : "/buyer";

  const handleCheckStatus = () => {
    const latest = refreshSession();
    if (!latest) return;
    if (latest.status === ACCOUNT_STATUSES.APPROVED) {
      setFeedback("Your demo account is now approved. Marketplace access is unlocked.");
    } else if (latest.status === ACCOUNT_STATUSES.REJECTED) {
      setFeedback(latest.reviewNote || "Your demo registration was rejected during review.");
    } else {
      setFeedback("Still pending administrator review. Use the prototype simulation control below to preview approval.");
    }
  };

  const handleSimulateApprove = () => {
    simulateApproval(session.userId, ACCOUNT_STATUSES.APPROVED, "Approved in mobile prototype simulation.");
    setFeedback("Simulated administrator approval applied. You can now open the marketplace.");
  };

  const handleSimulateReject = () => {
    simulateApproval(
      session.userId,
      ACCOUNT_STATUSES.REJECTED,
      "Simulated rejection: please provide clearer cooperative or bulk buyer details."
    );
    setFeedback("Simulated administrator rejection applied.");
  };

  return (
    <div className="mobile-frame-canvas min-h-screen">
      <main className="auth-screen mobile-shell-frame">
      <div>
        <AuthTopBar />

        <section style={{ display: "grid", gap: "16px", marginTop: "24px" }}>
          <div style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "10px" }}>
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: isApproved
                  ? "var(--color-farmer-soft-alt)"
                  : isRejected
                    ? "var(--color-danger-soft)"
                    : "var(--color-warning-soft)",
                color: isApproved
                  ? "var(--color-farmer)"
                  : isRejected
                    ? "var(--color-danger)"
                    : "var(--color-warning)"
              }}
            >
              {isApproved ? (
                <CheckCircle2 size={28} aria-hidden="true" />
              ) : isRejected ? (
                <XCircle size={28} aria-hidden="true" />
              ) : (
                <Clock size={28} aria-hidden="true" />
              )}
            </span>

            <StatusBadge status={session.status} />

            <h1 style={{ margin: 0, fontSize: "var(--text-xl)", color: "var(--color-ink)" }}>
              {isApproved
                ? "Your account is approved"
                : isRejected
                  ? "Registration needs attention"
                  : "Your account is under review"}
            </h1>

            <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.55 }}>
              {isApproved
                ? "Marketplace listings, search, messaging, and order workflows are unlocked for this demo account."
                : isRejected
                  ? session.reviewNote || "An administrator rejected this demo registration."
                  : "An OmishGo administrator is reviewing your registration details. Marketplace listings, search, and messaging will unlock once your account is approved."}
            </p>
          </div>

          <div className="ui-card" style={{ display: "grid", gap: "6px" }}>
            <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--color-muted)" }}>
              Account summary
            </span>
            <strong style={{ fontSize: "var(--text-base)", color: "var(--color-ink)" }}>
              {session.displayName} • {ROLE_LABELS[session.role]}
            </strong>
            <span style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
              {session.location} • Handle: {session.demoHandle}
            </span>
            {session.organizationName ? (
              <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                Organization: {session.organizationName}
              </span>
            ) : null}
          </div>

          {feedback ? (
            <div
              className={`alert-banner ${isRejected ? "alert-banner--error" : isApproved ? "alert-banner--success" : "alert-banner--warning"}`}
              role="status"
            >
              <span>{feedback}</span>
            </div>
          ) : null}

          {isApproved ? (
            <Button variant={session.role === ROLES.BUYER ? "buyer" : "primary"} fullWidth onClick={() => navigate(dashboardPath)}>
              Continue to {ROLE_LABELS[session.role]} Workspace
            </Button>
          ) : (
            <Button variant="primary" fullWidth onClick={handleCheckStatus}>
              <RefreshCw size={16} aria-hidden="true" />
              <span>Check approval status</span>
            </Button>
          )}

          <section className="ui-card" style={{ display: "grid", gap: "10px", background: "var(--color-surface-subtle)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <strong style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "var(--text-sm)", color: "var(--color-ink)" }}>
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Demo evaluation controls</span>
              </strong>
              <Badge variant="warning">SIMULATED</Badge>
            </div>
            <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--color-muted)", lineHeight: 1.45 }}>
              Mobile and Admin prototypes use separate browser storage. Use these demo buttons to simulate the
              administrator review outcome inside this browser.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              <Button variant="primary" onClick={handleSimulateApprove}>
                Simulate Approval
              </Button>
              <Button variant="danger" onClick={handleSimulateReject}>
                Simulate Rejection
              </Button>
            </div>
          </section>
        </section>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "24px" }}>
        <Link to="/help">
          <Button variant="outline" fullWidth>
            <HelpCircle size={16} aria-hidden="true" />
            <span>Help</span>
          </Button>
        </Link>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => {
            signOut();
            navigate("/");
          }}
        >
          <LogOut size={16} aria-hidden="true" />
          <span>Log out</span>
        </Button>
      </div>
      </main>
    </div>
  );
}
