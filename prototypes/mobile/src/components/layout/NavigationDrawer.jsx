import { useEffect } from "react";
import { ChevronLeft, LogOut, RotateCcw, User, Wifi, WifiOff } from "lucide-react";
import { NavLink } from "react-router";
import Badge from "../ui/Badge.jsx";
import { ROLE_LABELS, ROLES } from "../../lib/constants.js";
import { useAuth, useConnectivity } from "../../hooks/useAuth.js";
import { DRAWER_WORKSPACE_ITEMS, getDrawerAccountItems } from "./layoutConfig.js";

/**
 * Slide-over navigation drawer inspired by Stitch Farmer & Buyer Sidebars.
 * Scoped strictly to MVP Farmer/Buyer workflows in English.
 */
export default function NavigationDrawer({
  open,
  role,
  unreadCount = 0,
  onClose,
  onRequestReset,
  onSignOut
}) {
  const { session } = useAuth();
  const { isOnline, simulatedOffline, setSimulatedOffline } = useConnectivity();

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isBuyer = role === ROLES.BUYER;
  const roleLabel = ROLE_LABELS[role] ?? "Demo User";
  const workspaceItems = DRAWER_WORKSPACE_ITEMS[role] ?? [];
  const accountItems = getDrawerAccountItems(role);

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label={`${roleLabel} navigation drawer`}>
        <div>
          <div className="drawer-header">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-12 h-12 rounded-full bg-surface border-2 border-white/30 flex items-center justify-center flex-shrink-0"
                style={{ color: "var(--color-role, var(--color-farmer))" }}
              >
                <User size={24} aria-hidden="true" />
              </div>
              <div className="grid gap-1 min-w-0">
                <strong className="text-[16px] font-semibold leading-tight text-white truncate">
                  {session?.displayName ?? `Demo ${roleLabel}`}
                </strong>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-white text-[11px] font-semibold">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: isBuyer ? "#7dd3fc" : "#6ee7b7" }}
                      aria-hidden="true"
                    />
                    {roleLabel}
                  </span>
                  {session?.demoHandle ? (
                    <span className="text-[11px] text-white/80 font-medium">{session.demoHandle}</span>
                  ) : null}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border-0 text-white flex items-center justify-center flex-shrink-0 cursor-pointer"
              aria-label="Close navigation menu"
              onClick={onClose}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={`${roleLabel} menu sections`} className="p-4 grid gap-5">
            <div className="grid gap-1">
              <span className="drawer-section-label">{isBuyer ? "Buyer Workspace" : "Farmer Workspace"}</span>
              {workspaceItems.map(({ to, label, Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) => `drawer-link ${isActive ? "drawer-link--active" : ""}`.trim()}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon size={19} aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </span>
                </NavLink>
              ))}
            </div>

            <hr className="border-border-subtle m-0" />

            <div className="grid gap-1">
              <span className="drawer-section-label">Account &amp; Demo Tools</span>
              {accountItems.map(({ to, label, Icon, showUnread }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) => `drawer-link ${isActive ? "drawer-link--active" : ""}`.trim()}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon size={19} aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </span>
                  {showUnread && unreadCount > 0 ? (
                    <Badge variant="danger">{unreadCount}</Badge>
                  ) : null}
                </NavLink>
              ))}

              <button
                type="button"
                className="drawer-link"
                onClick={() => setSimulatedOffline(!simulatedOffline)}
              >
                <span className="flex items-center gap-3 min-w-0">
                  {isOnline ? (
                    <Wifi size={19} aria-hidden="true" />
                  ) : (
                    <WifiOff size={19} className="text-status-pending" aria-hidden="true" />
                  )}
                  <span className="truncate">Offline Simulation</span>
                </span>
                <Badge variant={isOnline ? "success" : "warning"}>
                  {isOnline ? "Online" : "Offline"}
                </Badge>
              </button>

              <button
                type="button"
                className="drawer-link"
                onClick={() => {
                  onClose?.();
                  onRequestReset?.();
                }}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <RotateCcw size={19} aria-hidden="true" />
                  <span className="truncate">Reset Demo Data</span>
                </span>
              </button>
            </div>
          </nav>
        </div>

        <div className="p-4 border-t border-border-subtle grid gap-2.5">
          <button
            type="button"
            className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-error-container/40 hover:bg-error-container/60 text-error border border-error/20 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            onClick={() => {
              onClose?.();
              onSignOut?.();
            }}
          >
            <LogOut size={17} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
          <p className="m-0 text-center text-xs text-on-surface-variant font-medium">
            v1.0.0 • English-only
          </p>
        </div>
      </aside>
    </div>
  );
}
