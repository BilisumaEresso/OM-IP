import { NavLink } from "react-router";
import { useAuth } from "../../hooks/useAuth.js";

const NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { to: "/accounts/pending", label: "Account review", icon: "how_to_reg" },
  { to: "/accounts", label: "User management", icon: "group", end: true },
  { to: "/listings", label: "Listings oversight", icon: "inventory_2" },
  { to: "/orders", label: "Orders overview", icon: "receipt_long" },
  { to: "/market-prices", label: "Market prices", icon: "monitoring" }
];

export default function Sidebar({ open = false, onClose }) {
  const { session, signOut } = useAuth();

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
            <div>
              <strong>OmishGo</strong>
              <span>Admin panel</span>
            </div>
          </div>

          <nav className="admin-nav">
            {NAV_LINKS.map(({ to, label, icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) => `admin-nav__link ${isActive ? "active" : ""}`.trim()}
              >
                <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="admin-sidebar__footer">
          <div className="admin-sidebar__identity">
            <strong>{session?.displayName ?? "Demo Admin"}</strong>
            <span>Administrator</span>
          </div>
          <button
            type="button"
            onClick={signOut}
            aria-label="Sign out of demo admin session"
            className="admin-sidebar__logout"
          >
            <span className="material-symbols-outlined" aria-hidden="true">logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
