import { ClipboardList, Home, MessageSquare, Package, Search, User } from "lucide-react";
import { NavLink } from "react-router";

const NAV_ITEMS = {
  farmer: [
    { to: "/farmer/listings", label: "Listings", Icon: Package },
    { to: "/farmer/orders", label: "Orders", Icon: ClipboardList },
    { to: "/farmer", label: "Home", Icon: Home, end: true },
    { to: "/farmer/messages", label: "Messages", Icon: MessageSquare },
    { to: "/farmer/profile", label: "Profile", Icon: User }
  ],
  buyer: [
    { to: "/buyer/marketplace", label: "Browse", Icon: Search },
    { to: "/buyer/orders", label: "Orders", Icon: ClipboardList },
    { to: "/buyer", label: "Home", Icon: Home, end: true },
    { to: "/buyer/messages", label: "Messages", Icon: MessageSquare },
    { to: "/buyer/profile", label: "Profile", Icon: User }
  ]
};

/**
 * White docked mobile bottom navigation matching the approved Figma visual baseline.
 */
export default function BottomNavigation({ role }) {
  const items = NAV_ITEMS[role] ?? [];

  return (
    <nav className="bottom-navigation" aria-label={`${role} mobile navigation`}>
      {items.map(({ to, label, Icon, end }) => (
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
      ))}
    </nav>
  );
}
