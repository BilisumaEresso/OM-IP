import { ArrowLeft, Bell, Menu } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { ROLE_LABELS, ROLES } from "../../lib/constants.js";
import { useLayout } from "../../hooks/useLayout.js";
import { getRouteHeaderMeta } from "./layoutConfig.js";

/**
 * Clean sticky role-colored header matching Stitch (Menu/Back | Title | Bell).
 * Demo/offline controls live inside the NavigationDrawer sidebar.
 */
export default function AppHeader({
  role,
  unreadCount = 0,
  drawerOpen = false,
  onOpenDrawer
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { headerOverride } = useLayout();

  const basePath = role === ROLES.BUYER ? "/buyer" : "/farmer";
  const roleLabel = ROLE_LABELS[role] ?? "Demo User";
  const routeMeta = getRouteHeaderMeta(pathname, role);
  const title = headerOverride?.title ?? routeMeta.title;
  const subtitle = headerOverride?.subtitle ?? `OmishGo • ${roleLabel}`;
  const isRootTab = headerOverride?.showBack ? false : routeMeta.isRootTab;
  const backTo = headerOverride?.backTo ?? routeMeta.backTo ?? basePath;
  const backLabel = headerOverride?.backLabel ?? routeMeta.backLabel ?? "Go back";

  return (
    <header className="app-header">
      <div className="app-header__leading">
        {isRootTab ? (
          <button
            type="button"
            className="header-icon-button header-icon-button--ghost -ml-1"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            onClick={onOpenDrawer}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className="header-icon-button header-icon-button--ghost -ml-1"
            aria-label={backLabel}
            onClick={() => navigate(backTo)}
          >
            <ArrowLeft size={21} aria-hidden="true" />
          </button>
        )}

        <div className="app-header__title-wrap">
          <span className="app-header__title">{title}</span>
          <span className="app-header__subtitle">{subtitle}</span>
        </div>
      </div>

      <div className="header-actions">
        {headerOverride?.rightSlot ?? (
          <Link
            to={`${basePath}/notifications`}
            className="header-icon-button"
            aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
          >
            <Bell size={20} aria-hidden="true" />
            {unreadCount > 0 ? (
              <span className="header-icon-button__count" aria-hidden="true">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            ) : null}
          </Link>
        )}
      </div>
    </header>
  );
}
