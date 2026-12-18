import { Bell, Wifi, WifiOff } from "lucide-react";
import { Link } from "react-router";
import Badge from "../ui/Badge.jsx";
import { ROLE_LABELS } from "../../lib/constants.js";
import { useConnectivity } from "../../hooks/useAuth.js";

export default function AppHeader({ role }) {
  const { isOnline, simulatedOffline, setSimulatedOffline } = useConnectivity();
  const basePath = role === "farmer" ? "/farmer" : "/buyer";
  const roleLabel = ROLE_LABELS[role] ?? "Demo User";

  return (
    <header className="app-header">
      <Link to={basePath} className="brand-lockup" aria-label={`OmishGo ${roleLabel} home`}>
        <img src="/icons/omishgo.svg" alt="" width={36} height={36} />
        <div className="brand-lockup__text">
          <strong>OmishGo</strong>
          <span>{roleLabel}</span>
        </div>
      </Link>

      <div className="header-actions">
        <Badge variant="warning">DEMO</Badge>
        <button
          type="button"
          className="icon-button"
          aria-label={isOnline ? "Online mode — click to simulate offline" : "Offline mode — click to go online"}
          title={isOnline ? "Online (tap to test offline mode)" : "Offline simulation active"}
          onClick={() => setSimulatedOffline(!simulatedOffline)}
        >
          {isOnline ? <Wifi size={18} aria-hidden="true" /> : <WifiOff size={18} color="#b45309" aria-hidden="true" />}
        </button>
        <Link to={`${basePath}/notifications`} className="icon-button" aria-label="Notifications">
          <Bell size={18} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
