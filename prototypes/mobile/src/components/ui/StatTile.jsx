import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

const TONE_CLASSES = {
  farmer: {
    card: "bg-farmer-container border-farmer-border",
    icon: "bg-primary text-white",
    value: "text-farmer-text-deep"
  },
  buyer: {
    card: "bg-buyer-container border-buyer-border",
    icon: "bg-buyer-primary text-white",
    value: "text-buyer-text-deep"
  },
  warning: {
    card: "bg-status-pending-bg/60 border-amber-200",
    icon: "bg-status-pending text-white",
    value: "text-on-surface"
  },
  neutral: {
    card: "bg-surface border-border",
    icon: "bg-surface-container text-on-surface-variant",
    value: "text-on-surface"
  }
};

/**
 * Stitch-inspired KPI count tile (counts/statuses only; excludes out-of-scope revenue/spend analytics).
 */
export default function StatTile({
  label,
  value,
  sublabel = "",
  icon: Icon = null,
  tone = "neutral",
  to = null,
  className = ""
}) {
  const styles = TONE_CLASSES[tone] ?? TONE_CLASSES.neutral;
  const content = (
    <div className="flex flex-col justify-between gap-3 h-full">
      <div className="flex items-center justify-between gap-2">
        {Icon ? (
          <span className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${styles.icon}`}>
            <Icon size={18} aria-hidden="true" />
          </span>
        ) : <span />}
        {to ? <ChevronRight size={16} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" /> : null}
      </div>
      <div className="grid gap-0.5">
        <strong className={`text-[22px] font-bold leading-7 tabular-nums ${styles.value}`}>
          {value}
        </strong>
        <span className="text-[13px] font-medium leading-4 text-on-surface-variant">
          {label}
        </span>
        {sublabel ? (
          <span className="text-[11px] text-on-surface-variant/90">{sublabel}</span>
        ) : null}
      </div>
    </div>
  );

  const classes = `block rounded-2xl border p-3.5 shadow-xs ${styles.card} ${to ? "hover:opacity-95 transition-opacity" : ""} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return <article className={classes}>{content}</article>;
}
