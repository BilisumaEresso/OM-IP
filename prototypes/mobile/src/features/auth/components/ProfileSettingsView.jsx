import { startTransition, useMemo, useState } from "react";
import {
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  LogOut,
  RotateCcw,
  ShieldCheck,
  User,
  Wifi,
  WifiOff
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import Button from "../../../components/ui/Button.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";
import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import { listingRepository } from "../../../data/repositories/listing.repository.js";
import { orderRepository } from "../../../data/repositories/order.repository.js";
import { useAuth, useConnectivity } from "../../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, LOCATIONS, ROLE_LABELS, ROLES } from "../../../lib/constants.js";
import { formatETB } from "../../../lib/formatters.js";
import { validateProfileInput } from "../../../lib/validators.js";

const AGREED_ORDER_STATUSES = new Set(["accepted", "closed"]);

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

  const metrics = useMemo(() => {
    const allListings = listingRepository.getAll();
    const allOrders = orderRepository.getAll();
    if (isBuyer) {
      const myOrders = allOrders.filter((o) => o.buyerId === session?.userId);
      const agreed = myOrders.filter((o) => AGREED_ORDER_STATUSES.has(o.status));
      const total = agreed.reduce(
        (sum, o) =>
          sum +
          (Number(o.requestedQuantity) || 0) *
            (Number(o.agreedPriceETB ?? o.proposedPriceETB ?? o.askingPriceETB) || 0),
        0
      );
      return [
        { label: "My Orders", value: myOrders.length, boxClass: "bg-buyer-container border-buyer-border", textClass: "text-buyer-text-deep" },
        { label: "Agreed", value: agreed.length, boxClass: "bg-farmer-container border-farmer-border", textClass: "text-farmer-text-deep" },
        { label: "Order Value", value: formatETB(total), boxClass: "bg-status-pending-bg border-border", textClass: "text-on-surface" }
      ];
    }

    const myListings = allListings.filter((l) => l.farmerId === session?.userId);
    const myOrders = allOrders.filter((o) => o.farmerId === session?.userId);
    const total = myOrders
      .filter((o) => AGREED_ORDER_STATUSES.has(o.status))
      .reduce(
        (sum, o) =>
          sum +
          (Number(o.requestedQuantity) || 0) *
            (Number(o.agreedPriceETB ?? o.proposedPriceETB ?? o.askingPriceETB) || 0),
        0
      );
    return [
      { label: "My Crops", value: myListings.length, boxClass: "bg-farmer-container border-farmer-border", textClass: "text-farmer-text-deep" },
      { label: "Sales Orders", value: myOrders.length, boxClass: "bg-buyer-container border-buyer-border", textClass: "text-buyer-text-deep" },
      { label: "Total Sales", value: formatETB(total), boxClass: "bg-status-pending-bg border-border", textClass: "text-on-surface" }
    ];
  }, [isBuyer, session?.userId]);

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

  const accentBg = isBuyer ? "bg-buyer-primary" : "bg-primary";
  const accentTint = isBuyer ? "bg-buyer-container text-buyer-primary" : "bg-farmer-container text-primary";

  return (
    <div className="page-container grid gap-4 pb-24">
      <h1 className="sr-only">Profile &amp; Settings</h1>

      {/* 1. Centered Profile Hero Card (Stitch Profile & Settings) */}
      <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col items-center text-center gap-1.5">
        <div className={`w-16 h-16 rounded-full ${accentBg} text-white flex items-center justify-center mb-1`}>
          <User size={32} aria-hidden="true" />
        </div>
        <h2 className="m-0 text-[22px] font-bold text-on-surface">
          {session?.displayName}
        </h2>
        <div className={`inline-flex items-center gap-1 ${isBuyer ? "text-buyer-primary" : "text-primary"}`}>
          <ShieldCheck size={15} aria-hidden="true" />
          <span className="text-[12px] font-semibold">
            {ROLE_LABELS[session?.role]}
          </span>
          <StatusBadge status={session?.status} />
        </div>
        <p className="m-0 text-[13px] text-on-surface-variant">
          {session?.demoHandle} • {session?.location}
        </p>
        {session?.organizationName ? (
          <p className="m-0 text-[13px] text-on-surface-variant">
            {session.organizationName}
          </p>
        ) : null}
      </section>

      {/* 2. 3-Column Metrics Row (Stitch Profile & Settings) */}
      <section
        aria-label={isBuyer ? "Buyer summary" : "Producer summary"}
        className="grid grid-cols-3 gap-2.5 items-stretch"
      >
        {metrics.map((m) => (
          <article
            key={m.label}
            className={`h-full border rounded-2xl px-2 py-3 flex flex-col items-center justify-center text-center gap-0.5 ${m.boxClass}`}
          >
            <p className={`m-0 text-[15px] font-bold tabular-nums leading-5 ${m.textClass}`}>
              {m.value}
            </p>
            <span className="text-[12px] text-on-surface-variant">{m.label}</span>
          </article>
        ))}
      </section>

      {/* 3. Edit Demo Profile Card */}
      <section className="bg-surface border border-border rounded-2xl p-4 shadow-sm">
        <h2 className="m-0 mb-3 text-[16px] font-semibold text-on-surface">
          Edit demo profile
        </h2>

        {savedMessage ? (
          <div className="alert-banner alert-banner--success mb-3" role="status">
            <CheckCircle2 size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: "1px" }} />
            <span>{savedMessage}</span>
          </div>
        ) : null}

        <form onSubmit={handleSaveProfile} className="grid gap-3" noValidate>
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

      {/* 4. Preferences Card (Stitch Profile & Settings) */}
      <section className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-1" aria-label="Preferences and tools">
        <h2 className="m-0 pb-1 text-[16px] font-semibold text-on-surface">Preferences</h2>

        <div className="divide-y divide-border/70">
          <Link
            to={`${basePath}/market-prices`}
            className="w-full min-h-[56px] py-2.5 flex items-center justify-between gap-3 hover:bg-surface-dim rounded-lg px-1"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${accentTint}`}>
                <BarChart3 size={19} aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] font-semibold text-on-surface">Market Index</span>
                <span className="text-[12px] text-on-surface-variant">Market-observed wholesale rates</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to={`${basePath}/notifications`}
            className="w-full min-h-[56px] py-2.5 flex items-center justify-between gap-3 hover:bg-surface-dim rounded-lg px-1"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${accentTint}`}>
                <Bell size={19} aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] font-semibold text-on-surface">Notifications</span>
                <span className="text-[12px] text-on-surface-variant">Order &amp; message updates</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to={`${basePath}/help`}
            className="w-full min-h-[56px] py-2.5 flex items-center justify-between gap-3 hover:bg-surface-dim rounded-lg px-1"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-full bg-status-pending-bg text-status-pending flex items-center justify-center flex-shrink-0">
                <HelpCircle size={19} aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] font-semibold text-on-surface">Support &amp; Help</span>
                <span className="text-[12px] text-on-surface-variant">FAQ and platform guidelines</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setSimulatedOffline(!simulatedOffline)}
            className="w-full min-h-[56px] py-2.5 flex items-center justify-between gap-3 hover:bg-surface-dim rounded-lg px-1 bg-transparent border-0 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${simulatedOffline ? "bg-status-pending-bg text-status-pending" : accentTint}`}>
                {isOnline ? <Wifi size={19} aria-hidden="true" /> : <WifiOff size={19} aria-hidden="true" />}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] font-semibold text-on-surface">Offline mode simulation</span>
                <span className={`text-[12px] ${simulatedOffline ? "text-status-pending" : "text-on-surface-variant"}`}>
                  {simulatedOffline ? "Simulated offline (Tap to go online)" : "Online (Tap to test offline)"}
                </span>
              </div>
            </div>
            <ChevronRight size={18} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="w-full min-h-[56px] py-2.5 flex items-center justify-between gap-3 hover:bg-surface-dim rounded-lg px-1 bg-transparent border-0 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center flex-shrink-0">
                <RotateCcw size={19} aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] font-semibold text-on-surface">Reset synthetic demo data</span>
                <span className="text-[12px] text-on-surface-variant">Restore initial seed state</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 5. Sign Out Button (Stitch red-tinted outline) */}
      <button
        type="button"
        onClick={() => {
          navigate("/");
          startTransition(() => {
            signOut();
          });
        }}
        className="w-full min-h-[48px] px-4 py-2 rounded-xl bg-error-container/40 hover:bg-error-container/60 text-error border border-error/20 flex items-center justify-center gap-2 text-[14px] font-semibold cursor-pointer"
      >
        <LogOut size={18} aria-hidden="true" />
        <span>Log out / Switch demo role</span>
      </button>

      <p className="m-0 text-[12px] text-on-surface-variant text-center">
        {DEMO_DISCLOSURES.DEMO_MODE} English-only semester prototype.
      </p>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset synthetic demo data?"
        message="This clears local demo changes in this browser, restores initial seed accounts/listings/orders/prices, and logs out of the current session."
        confirmLabel="Reset demo data"
        confirmVariant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}
