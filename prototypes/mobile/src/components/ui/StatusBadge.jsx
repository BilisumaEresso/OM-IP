import { AlertCircle, CheckCircle2, Clock, CloudOff, FileEdit, Lock, XCircle } from "lucide-react";
import Badge from "./Badge.jsx";
import {
  ACCOUNT_STATUSES,
  ACCOUNT_STATUS_LABELS,
  LISTING_STATUSES,
  LISTING_STATUS_LABELS,
  ORDER_STATUSES,
  ORDER_STATUS_LABELS
} from "../../lib/constants.js";

const STATUS_STYLE_MAP = {
  [ACCOUNT_STATUSES.APPROVED]: { variant: "success", label: ACCOUNT_STATUS_LABELS[ACCOUNT_STATUSES.APPROVED], Icon: CheckCircle2 },
  [ACCOUNT_STATUSES.PENDING]: { variant: "warning", label: ACCOUNT_STATUS_LABELS[ACCOUNT_STATUSES.PENDING], Icon: Clock },
  [ACCOUNT_STATUSES.REJECTED]: { variant: "danger", label: ACCOUNT_STATUS_LABELS[ACCOUNT_STATUSES.REJECTED], Icon: XCircle },

  [LISTING_STATUSES.AVAILABLE]: { variant: "success", label: LISTING_STATUS_LABELS[LISTING_STATUSES.AVAILABLE], Icon: CheckCircle2 },
  [LISTING_STATUSES.DRAFT]: { variant: "neutral", label: LISTING_STATUS_LABELS[LISTING_STATUSES.DRAFT], Icon: FileEdit },
  [LISTING_STATUSES.CLOSED]: { variant: "neutral", label: LISTING_STATUS_LABELS[LISTING_STATUSES.CLOSED], Icon: Lock },
  [LISTING_STATUSES.FLAGGED]: { variant: "danger", label: LISTING_STATUS_LABELS[LISTING_STATUSES.FLAGGED], Icon: AlertCircle },

  [ORDER_STATUSES.REQUESTED]: { variant: "warning", label: ORDER_STATUS_LABELS[ORDER_STATUSES.REQUESTED], Icon: Clock },
  [ORDER_STATUSES.ACCEPTED]: { variant: "success", label: ORDER_STATUS_LABELS[ORDER_STATUSES.ACCEPTED], Icon: CheckCircle2 },
  [ORDER_STATUSES.CHANGES_PROPOSED]: { variant: "info", label: ORDER_STATUS_LABELS[ORDER_STATUSES.CHANGES_PROPOSED], Icon: AlertCircle },
  [ORDER_STATUSES.WITHDRAWN]: { variant: "neutral", label: ORDER_STATUS_LABELS[ORDER_STATUSES.WITHDRAWN], Icon: XCircle },

  waiting_to_sync: { variant: "warning", label: "Waiting to sync", Icon: CloudOff }
};

export default function StatusBadge({ status, labelOverride = "" }) {
  const config = STATUS_STYLE_MAP[status] ?? {
    variant: "neutral",
    label: status || "Unknown",
    Icon: AlertCircle
  };
  const { variant, label, Icon } = config;

  return (
    <Badge variant={variant}>
      <Icon size={13} aria-hidden="true" />
      <span>{labelOverride || label}</span>
    </Badge>
  );
}
