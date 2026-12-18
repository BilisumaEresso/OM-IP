import { useState } from "react";
import { Outlet } from "react-router";
import Header from "./Header.jsx";
import Sidebar from "./Sidebar.jsx";
import { DEMO_DISCLOSURES } from "../../lib/constants.js";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  return (
    <div className="admin-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="admin-main">
        <div className="demo-banner">
          <span>{DEMO_DISCLOSURES.DEMO_MODE}</span>
        </div>
        <Header
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
          onReset={() => setResetTick((v) => v + 1)}
        />
        <Outlet key={resetTick} />
      </div>
    </div>
  );
}
