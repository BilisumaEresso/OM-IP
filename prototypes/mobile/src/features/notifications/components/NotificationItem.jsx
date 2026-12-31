import { Bell, CheckCircle2, ClipboardList, MessageSquare, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import { Badge, Button, Card } from "../../../components/ui/index.js";
import { ROLES } from "../../../lib/constants.js";
import { formatDate } from "../../../lib/formatters.js";

const TYPE_ICONS = {
  order_request: ClipboardList,
  order_update: CheckCircle2,
  message: MessageSquare,
  account_status: ShieldCheck
};

function getTargetRoute(notification, role) {
  const prefix = role === ROLES.FARMER ? "/farmer" : "/buyer";
  if ((notification.type === "order_request" || notification.type === "order_update") && notification.relatedRecordId) {
    return `${prefix}/orders/${notification.relatedRecordId}`;
  }
  if (notification.type === "message" && notification.relatedRecordId) {
    return `${prefix}/messages/${notification.relatedRecordId}`;
  }
  return null;
}

/**
 * Single simulated notification card with type icon, unread badge, deep link, and mark-read action.
 */
export default function NotificationItem({ notification, role = "buyer", onMarkRead }) {
  const Icon = TYPE_ICONS[notification.type] ?? Bell;
  const isUnread = !notification.readStatus;
  const targetRoute = getTargetRoute(notification, role);

  return (
    <Card
      as="article"
      variant={isUnread ? (role === ROLES.FARMER ? "farmer" : "buyer") : "default"}
      className="grid gap-2"
    >
      <div className="flex items-start gap-2.5">
        <span className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center flex-shrink-0">
          <Icon size={17} aria-hidden="true" className="text-on-surface" />
        </span>

        <div className="min-w-0 flex-1 grid gap-0.5">
          <div className="flex items-start justify-between gap-2">
            <h2 className="m-0 text-[14px] font-semibold text-on-surface">
              {notification.title}
            </h2>
            {isUnread ? <Badge tone="warning">Unread</Badge> : null}
          </div>
          <p className="m-0 text-[13px] text-on-surface-variant leading-4">
            {notification.message}
          </p>
          <span className="text-[11px] text-on-surface-variant pt-0.5">
            {formatDate(notification.createdAt)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-border/60">
        {targetRoute ? (
          <Link to={targetRoute}>
            <Button variant="outline">View details</Button>
          </Link>
        ) : null}
        {isUnread ? (
          <Button variant="ghost" onClick={() => onMarkRead?.(notification.id)}>
            Mark read
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
