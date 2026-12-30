import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

const TONE_MAP = {
  info: { className: "info-banner", Icon: Info, role: undefined },
  warning: { className: "alert-banner alert-banner--warning", Icon: AlertTriangle, role: undefined },
  success: { className: "alert-banner alert-banner--success", Icon: CheckCircle2, role: "status" },
  error: { className: "alert-banner alert-banner--error", Icon: AlertCircle, role: "alert" }
};

/**
 * Explicit business-rule and prototype disclosure callout (direct payment, manual transport, fees, offline status).
 */
export default function DisclosureBanner({
  tone = "info",
  title = "",
  text,
  children,
  className = ""
}) {
  const config = TONE_MAP[tone] ?? TONE_MAP.info;
  const Icon = config.Icon;

  return (
    <div className={`${config.className} ${className}`.trim()} role={config.role}>
      <Icon size={18} aria-hidden="true" className="flex-shrink-0 mt-0.5" />
      <div className="grid gap-0.5 min-w-0">
        {title ? <strong className="text-[13px] font-semibold">{title}</strong> : null}
        {text ? <span>{text}</span> : null}
        {children}
      </div>
    </div>
  );
}
