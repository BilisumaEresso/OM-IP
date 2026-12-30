import {
  Activity,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  TrendingUp,
  UserCheck,
  Users
} from "lucide-react";
import { NavLink } from "react-router";
import { useAuth } from "../../hooks/useAuth.js";

const NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/accounts/pending", label: "Account review", Icon: UserCheck },
  { to: "/accounts", label: "User management", Icon: Users, end: true },
  { to: "/listings", label: "Listings oversight", Icon: Package },
  { to: "/orders", label: "Orders overview", Icon: ClipboardList },
  { to: "/market-prices", label: "Market prices", Icon: TrendingUp },
  { to: "/activity", label: "Activity log", Icon: Activity }
];

export default function Sidebar({ open = false, onClose, hideActivity = false }) {
  const { session, signOut } = useAuth();
  const visibleLinks = hideActivity ? NAV_LINKS.filter(({ label }) => label !== "Activity log") : NAV_LINKS;

  return (
    <>
      <div
        className={`admin-sidebar-backdrop ${open ? "admin-sidebar-backdrop--open" : ""}`.trim()}
        aria-hidden="true"
        onClick={onClose}
      />
      <aside className={`admin-sidebar ${open ? "admin-sidebar--open" : ""}`.trim()} aria-label="Administrator navigation">
        <div>
          <div className="admin-brand">
            <img src="/logo.svg" alt="" width={36} height={36} />
            <div>
              <strong style={{ display: "block", fontSize: "1rem", color: "var(--color-ink)" }}>OmishGo</strong>
              <span style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-farmer)" }}>
                Admin panel
              </span>
            </div>
          </div>

          <nav className="admin-nav">
            {visibleLinks.map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) => `admin-nav__link ${isActive ? "active" : ""}`.trim()}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            paddingTop: "14px",
            borderTop: "1px solid var(--color-border)"
          }}
        >
          <div>
            <strong style={{ display: "block", fontSize: "var(--text-sm)", color: "var(--color-ink)" }}>
              {session?.displayName ?? "Demo Admin"}
            </strong>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
              Administrator (Demo)
            </span>
          </div>
          <button
            type="button"
            onClick={signOut}
            aria-label="Sign out of demo admin session"
            className="ui-button ui-button--ghost"
            style={{ minWidth: "44px", padding: "8px" }}
          >
            <LogOut size={18} aria-hidden="true" />
          </button>
        </div>
      </aside>
    </>
  );
}
