import { Outlet } from "react-router";
import AppHeader from "./AppHeader.jsx";
import BottomNavigation from "./BottomNavigation.jsx";
import { DEMO_DISCLOSURES, ROLES } from "../../lib/constants.js";
import { useConnectivity } from "../../hooks/useAuth.js";

export default function BuyerLayout() {
  const { isOnline } = useConnectivity();

  return (
    <div className="app-shell theme-buyer">
      <div className="demo-banner">
        <span>{isOnline ? DEMO_DISCLOSURES.DEMO_MODE : "Offline simulation active — browse cached demo records only."}</span>
      </div>
      <AppHeader role={ROLES.BUYER} />
      <Outlet />
      <BottomNavigation role={ROLES.BUYER} />
    </div>
  );
}
