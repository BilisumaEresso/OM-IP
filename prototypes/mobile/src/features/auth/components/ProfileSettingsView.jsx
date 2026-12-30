import { startTransition, useState } from "react";
import { Bell, CheckCircle2, HelpCircle, LogOut, RotateCcw, Wifi, WifiOff } from "lucide-react";
import { Link, useNavigate } from "react-router";
import PageContainer from "../../../components/layout/PageContainer.jsx";
import Button from "../../../components/ui/Button.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import { useAuth, useConnectivity } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, LOCATIONS, ROLE_LABELS, ROLES } from "../../../lib/constants.js";
import { validateProfileInput } from "../../../lib/validators.js";

export default function ProfileSettingsView() {
  const { session, updateProfile, resetAllDemoData, signOut } = useAuth();
  const { isOnline, simulatedOffline, setSimulatedOffline } = useConnectivity();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(session?.displayName ?? "");
  const [location, setLocation] = useState(session?.location ?? LOCATIONS[0]);
  const [organizationName, setOrganizationName] = useState(session?.organizationName ?? "");
  const [fieldErrors, setFieldErrors] = useState({});
  const [savedMessage, setSavedMessage] = useState("");
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const isBuyer = session?.role === ROLES.BUYER;
  const basePath = isBuyer ? "/buyer" : "/farmer";

  const handleSaveProfile = (event) => {
    event.preventDefault();
    setSavedMessage("");
    const check = validateProfileInput({
      displayName,
      location,
      role: session?.role,
      organizationName
    });
    setFieldErrors(check.fieldErrors);
    if (!check.valid) return;

    updateProfile(session.userId, { displayName, location, organizationName });
    setSavedMessage("Demo profile updated locally.");
  };

  const handleConfirmReset = () => {
    setConfirmResetOpen(false);
    navigate("/");
    startTransition(() => {
      resetAllDemoData();
    });
  };

  return (
    <PageContainer
      eyebrow="Account & settings"
      title="Profile & Settings"
      description="Manage your synthetic demo profile, offline simulation state, and session controls."
    >
      <div style={{ display: "grid", gap: "16px" }}>
        <section className="ui-card" style={{ display: "grid", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: "var(--text-lg)", color: "var(--color-ink)" }}>
                {session?.displayName}
              </h2>
              <p style={{ margin: "4px 0 0", fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                {ROLE_LABELS[session?.role]} • {session?.demoHandle} • {session?.location}
              </p>
            </div>
            <StatusBadge status={session?.status} />
          </div>

          {session?.organizationName ? (
            <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-ink-secondary)" }}>
              Organization: <strong>{session.organizationName}</strong>
            </p>
          ) : null}
        </section>

        <section className="ui-card">
          <h2 style={{ margin: "0 0 12px", fontSize: "var(--text-md)", color: "var(--color-ink)" }}>
            Edit demo profile
          </h2>

          {savedMessage ? (
            <div className="alert-banner alert-banner--success" role="status" style={{ marginBottom: "12px" }}>
              <CheckCircle2 size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: "1px" }} />
              <span>{savedMessage}</span>
            </div>
          ) : null}

          <form onSubmit={handleSaveProfile} style={{ display: "grid", gap: "12px" }} noValidate>
            <Input
              label="Full name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              error={fieldErrors.displayName}
            />
            <Select
              label="Location (Region & Woreda)"
              options={LOCATIONS}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              error={fieldErrors.location}
            />
            {isBuyer ? (
              <Input
                label="Business / Organization name"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                error={fieldErrors.organizationName}
              />
            ) : null}
            <Button type="submit" variant={isBuyer ? "buyer" : "primary"} fullWidth>
              Save profile changes
            </Button>
          </form>
        </section>

        <section className="ui-card" style={{ padding: 0, overflow: "hidden" }} aria-label="Preferences and tools">
          <Link to={`${basePath}/notifications`} className="settings-row">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
              <Bell size={18} aria-hidden="true" />
              <span>Notifications</span>
            </span>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>View updates →</span>
          </Link>

          <Link to={`${basePath}/help`} className="settings-row">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
              <HelpCircle size={18} aria-hidden="true" />
              <span>Help &amp; FAQ</span>
            </span>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>Open guide →</span>
          </Link>

          <button
            type="button"
            className="settings-row"
            onClick={() => setSimulatedOffline(!simulatedOffline)}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
              {isOnline ? <Wifi size={18} aria-hidden="true" /> : <WifiOff size={18} color="#b45309" aria-hidden="true" />}
              <span>Offline mode simulation</span>
            </span>
            <span style={{ fontSize: "var(--text-xs)", color: simulatedOffline ? "var(--color-warning)" : "var(--color-muted)" }}>
              {simulatedOffline ? "Simulated offline (Tap to go online)" : "Online (Tap to test offline)"}
            </span>
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() => setConfirmResetOpen(true)}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
              <RotateCcw size={18} aria-hidden="true" />
              <span>Reset synthetic demo data</span>
            </span>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>Restore seed state</span>
          </button>
        </section>

        <Button
          variant="secondary"
          fullWidth
          onClick={() => {
            navigate("/");
            startTransition(() => {
              signOut();
            });
          }}
        >
          <LogOut size={16} aria-hidden="true" />
          <span>Log out / Switch demo role</span>
        </Button>

        <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--color-muted)", textAlign: "center" }}>
          {DEMO_DISCLOSURES.DEMO_MODE} English-only semester prototype.
        </p>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset synthetic demo data?"
        message="This clears local demo changes in this browser, restores initial seed accounts/listings/orders/prices, and logs out of the current session."
        confirmLabel="Reset demo data"
        confirmVariant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </PageContainer>
  );
}
