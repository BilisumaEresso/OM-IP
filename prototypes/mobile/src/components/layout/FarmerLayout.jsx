import { Outlet } from "react-router";
import AppHeader from "./AppHeader.jsx";
import BottomNavigation from "./BottomNavigation.jsx";
import { DEMO_DISCLOSURES, ROLES } from "../../lib/constants.js";
import { useConnectivity } from "../../hooks/useAuth.js";

export default function FarmerLayout() {
  const { isOnline } = useConnectivity();

  return (
    <div className="app-shell theme-farmer">
      <div className="demo-banner">
        <span>{isOnline ? DEMO_DISCLOSURES.DEMO_MODE : "Offline simulation active — local drafts remain unpublished until synced."}</span>
      </div>
      <AppHeader role={ROLES.FARMER} />
      <Outlet />
      <BottomNavigation role={ROLES.FARMER} />
    </div>
  );
}
