import { useState } from "react";
import { CheckCircle2, HelpCircle, Hourglass, LogOut, RefreshCw, ShieldCheck, XCircle } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router";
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

  const iconWrapClass = isApproved
    ? "bg-farmer-container text-primary"
    : isRejected
      ? "bg-error-container text-error"
      : "bg-status-pending-bg text-status-pending";

  return (
    <div className="mobile-frame-canvas min-h-screen">
      <main className="auth-screen mobile-shell-frame flex flex-col justify-between gap-5 bg-canvas-warm">
        <AuthTopBar />

        <div className="flex flex-col gap-4 my-auto">
          {/* Centered Status Card (Stitch Pending Approval Status) */}
          <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col items-center text-center gap-3">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${iconWrapClass}`}>
              {isApproved ? (
                <CheckCircle2 size={32} aria-hidden="true" />
              ) : isRejected ? (
                <XCircle size={32} aria-hidden="true" />
              ) : (
                <Hourglass size={32} aria-hidden="true" />
              )}
            </div>

            <StatusBadge status={session.status} />

            <h1 className="m-0 text-[22px] font-bold leading-7 text-on-surface">
              {isApproved
                ? "Your account is approved"
                : isRejected
                  ? "Registration needs attention"
                  : "Your account is under review"}
            </h1>

            <p className="m-0 text-[14px] text-on-surface-variant leading-5">
              {isApproved
                ? "Marketplace listings, search, messaging, and order workflows are unlocked for this demo account."
                : isRejected
                  ? session.reviewNote || "An administrator rejected this demo registration."
                  : "An OmishGo administrator is reviewing your registration details. Marketplace listings, search, and messaging will unlock once your account is approved."}
            </p>

            <div className="w-full rounded-xl bg-surface-dim border border-border p-3.5 text-left grid gap-0.5 mt-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
                Account summary
              </span>
              <p className="m-0 text-[13px] font-semibold text-on-surface">
                {session.displayName} • {ROLE_LABELS[session.role]}
              </p>
              <p className="m-0 text-[12px] text-on-surface-variant">
                {session.location} • Handle: {session.demoHandle}
              </p>
              {session.organizationName ? (
                <p className="m-0 text-[12px] text-on-surface-variant">
                  Organization: {session.organizationName}
                </p>
              ) : null}
            </div>
          </section>

          {feedback ? (
            <div
              className={`alert-banner ${isRejected ? "alert-banner--error" : isApproved ? "alert-banner--success" : "alert-banner--warning"}`}
              role="status"
            >
              <span>{feedback}</span>
            </div>
          ) : null}

          <section className="rounded-xl bg-surface border border-border p-3.5 grid gap-2.5">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold text-on-surface">
              <ShieldCheck size={16} className="text-primary" aria-hidden="true" />
              <span>Demo evaluation controls (Simulated)</span>
            </div>
            <p className="m-0 text-[12px] text-on-surface-variant leading-4">
              Mobile and Admin prototypes use separate browser storage. Simulate the administrator review outcome here.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="primary" onClick={handleSimulateApprove}>
                Simulate Approval
              </Button>
              <Button variant="danger" onClick={handleSimulateReject}>
                Simulate Rejection
              </Button>
            </div>
          </section>
        </div>

        <footer className="grid gap-2.5">
          {isApproved ? (
            <Button
              variant={session.role === ROLES.BUYER ? "buyer" : "primary"}
              fullWidth
              onClick={() => navigate(dashboardPath)}
            >
              Continue to {ROLE_LABELS[session.role]} Workspace
            </Button>
          ) : (
            <Button variant="primary" fullWidth onClick={handleCheckStatus}>
              <RefreshCw size={16} aria-hidden="true" />
              <span>Check approval status</span>
            </Button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <Link to="/help">
              <Button variant="outline" fullWidth>
                <HelpCircle size={16} aria-hidden="true" />
                <span>Help</span>
              </Button>
            </Link>
            <Button
              variant="outline"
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
        </footer>
      </main>
    </div>
  );
}
