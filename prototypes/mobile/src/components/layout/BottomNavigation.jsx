import { NavLink } from "react-router";
import { BOTTOM_NAV_ITEMS } from "./layoutConfig.js";

/**
 * White docked 5-item mobile bottom navigation matching Stitch tabs.html
 * with the centered circular role-colored Home button.
 */
export default function BottomNavigation({ role }) {
  const items = BOTTOM_NAV_ITEMS[role] ?? [];

  return (
    <nav className="bottom-navigation" aria-label={`${role} mobile navigation`}>
      {items.map(({ to, label, Icon, end, isCenter }) =>
        isCenter ? (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={label}
            className={({ isActive }) => `nav-item--center ${isActive ? "active" : ""}`.trim()}
          >
            <span className="nav-item__center-orb">
              <Icon size={22} aria-hidden="true" />
            </span>
            <span className="sr-only">{label}</span>
          </NavLink>
        ) : (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`.trim()}
          >
            <span className="nav-item__icon">
              <Icon size={20} aria-hidden="true" />
            </span>
            <span>{label}</span>
          </NavLink>
        )
      )}
    </nav>
  );
}
