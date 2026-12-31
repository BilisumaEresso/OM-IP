import { useMemo, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import {
  Button,
  DisclosureBanner,
  EmptyState,
  Tabs,
  Toast
} from "../../../components/ui/index.js";
import { notificationRepository } from "../../../data/repositories/notification.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { ROLES } from "../../../lib/constants.js";
import NotificationItem from "../components/NotificationItem.jsx";

export default function Notifications() {
  const { session } = useAuth();
  const role = session?.role === ROLES.FARMER ? ROLES.FARMER : ROLES.BUYER;

  const [items, setItems] = useState(() => notificationRepository.getAll());
  const [activeTab, setActiveTab] = useState("all");
  const [toast, setToast] = useState("");

  const myNotifications = useMemo(
    () =>
      items
        .filter((item) => item.recipientId === session?.userId)
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))),
    [items, session?.userId]
  );

  const unreadCount = useMemo(
    () => myNotifications.filter((item) => !item.readStatus).length,
    [myNotifications]
  );

  const filtered = useMemo(() => {
    if (activeTab === "unread") return myNotifications.filter((item) => !item.readStatus);
    return myNotifications;
  }, [activeTab, myNotifications]);

  const tabs = [
    { key: "all", label: "All", count: myNotifications.length },
    { key: "unread", label: "Unread", count: unreadCount }
  ];

  function handleMarkRead(id) {
    notificationRepository.update(id, { readStatus: true });
    setItems(notificationRepository.getAll());
    setToast("Marked as read.");
  }

  function handleMarkAllRead() {
    for (const item of myNotifications) {
      if (!item.readStatus) {
        notificationRepository.update(item.id, { readStatus: true });
      }
    }
    setItems(notificationRepository.getAll());
    setToast("All notifications marked as read.");
  }

  return (
    <div className="page-container grid gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="grid gap-1">
          <h1 className="m-0 text-[22px] font-bold tracking-tight text-on-surface">Notifications</h1>
          <p className="m-0 text-[13px] text-on-surface-variant">
            {unreadCount} unread of {myNotifications.length} total
          </p>
        </div>
        {unreadCount > 0 ? (
          <Button variant="outline" onClick={handleMarkAllRead} className="flex-shrink-0">
            <CheckCheck size={16} aria-hidden="true" />
            <span>Mark all read</span>
          </Button>
        ) : null}
      </div>

      <Tabs items={tabs} activeKey={activeTab} onChange={setActiveTab} />

      <DisclosureBanner title="Simulated notifications">
        Alerts are generated and stored locally in this browser for demo purposes. No real SMS or push notifications are sent.
      </DisclosureBanner>

      {filtered.length === 0 ? (
        <EmptyState
          title={activeTab === "unread" ? "You're all caught up" : "No notifications yet"}
          description={
            activeTab === "unread"
              ? "There are no unread alerts right now."
              : "Order updates, messages, and account status notices will appear here."
          }
          icon={Bell}
        />
      ) : (
        <div className="grid gap-2.5">
          {filtered.map((item) => (
            <NotificationItem
              key={item.id}
              notification={item}
              role={role}
              onMarkRead={handleMarkRead}
            />
          ))}
        </div>
      )}

      {toast ? <Toast message={toast} onClose={() => setToast("")} /> : null}
    </div>
  );
}
