import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "./Header.jsx";
import Sidebar from "./Sidebar.jsx";
import { DEMO_DISCLOSURES } from "../../lib/constants.js";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";

  return (
    <div className="admin-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} hideActivity={isDashboard} />
      <div className="admin-main">
        {!isDashboard ? <div className="demo-banner"><span>{DEMO_DISCLOSURES.DEMO_MODE}</span></div> : null}
        {!isDashboard ? (
          <Header
            onMenuClick={() => setSidebarOpen((prev) => !prev)}
            onReset={() => setResetTick((v) => v + 1)}
          />
        ) : null}
        <Outlet key={resetTick} />
      </div>
    </div>
  );
}
