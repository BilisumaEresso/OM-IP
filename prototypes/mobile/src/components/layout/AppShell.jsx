import { startTransition, useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { LayoutContext } from "../../app/contexts.js";
import { notificationRepository } from "../../data/repositories/notification.repository.js";
import { useAuth, useConnectivity } from "../../hooks/useAuth.js";
import { DEMO_DISCLOSURES, ROLES } from "../../lib/constants.js";
import ConfirmDialog from "../ui/ConfirmDialog.jsx";
import AppHeader from "./AppHeader.jsx";
import BottomNavigation from "./BottomNavigation.jsx";
import NavigationDrawer from "./NavigationDrawer.jsx";
import Toast from "../ui/Toast.jsx";

/**
 * Shared mobile shell framing Stitch's max-w-md container, role theming,
 * demo/offline banner, sticky header, navigation drawer, and bottom tab bar.
 */
export default function AppShell({ role }) {
  const { session, resetAllDemoData, signOut } = useAuth();
  const { isOnline } = useConnectivity();
  const navigate = useNavigate();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [headerOverride, setHeaderOverride] = useState(null);
  const [toast, setToast] = useState(null);

  const isBuyer = role === ROLES.BUYER;

  const unreadCount = session?.userId
    ? notificationRepository
        .getAll()
        .filter((item) => item.recipientId === session.userId && !item.readStatus).length
    : 0;

  const layoutValue = useMemo(
    () => ({
      headerOverride,
      setHeaderOverride,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      showToast: (nextToast) => {
        if (!nextToast) {
          setToast(null);
          return;
        }
        setToast(typeof nextToast === "string" ? { message: nextToast, variant: "info" } : nextToast);
      }
    }),
    [headerOverride]
  );

  const offlineCopy = isBuyer
    ? "Offline simulation active — browse cached demo records only."
    : "Offline simulation active — local drafts remain unpublished until synced.";

  const handleConfirmReset = () => {
    setConfirmResetOpen(false);
    navigate("/");
    startTransition(() => {
      resetAllDemoData();
    });
  };

  const handleSignOut = () => {
    navigate("/");
    startTransition(() => {
      signOut();
    });
  };

  return (
    <LayoutContext.Provider value={layoutValue}>
      <div className="mobile-frame-canvas min-h-screen">
        <div className={`app-shell mobile-shell-frame ${isBuyer ? "theme-buyer" : "theme-farmer"}`}>
          <div className="demo-banner">
            <span>{isOnline ? DEMO_DISCLOSURES.DEMO_MODE : offlineCopy}</span>
          </div>

          <AppHeader
            role={role}
            unreadCount={unreadCount}
            drawerOpen={drawerOpen}
            onOpenDrawer={() => setDrawerOpen(true)}
          />

          <Outlet />

          {toast ? (
            <div className="px-4 pb-2">
              <Toast
                variant={toast.variant}
                message={toast.message}
                onDismiss={() => setToast(null)}
              />
            </div>
          ) : null}

          <BottomNavigation role={role} />

          <NavigationDrawer
            open={drawerOpen}
            role={role}
            unreadCount={unreadCount}
            onClose={() => setDrawerOpen(false)}
            onRequestReset={() => setConfirmResetOpen(true)}
            onSignOut={handleSignOut}
          />

          <ConfirmDialog
            open={confirmResetOpen}
            title="Reset synthetic demo data?"
            message="This clears local demo changes in this browser, restores initial seed accounts, listings, orders, and market prices, and logs out."
            confirmLabel="Reset demo data"
            confirmVariant="danger"
            onConfirm={handleConfirmReset}
            onCancel={() => setConfirmResetOpen(false)}
          />
        </div>
      </div>
    </LayoutContext.Provider>
  );
}
