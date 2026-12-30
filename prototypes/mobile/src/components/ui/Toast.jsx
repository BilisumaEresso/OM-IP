import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const VARIANT_CLASSES = {
  success: { wrapper: "alert-banner alert-banner--success", Icon: CheckCircle2, role: "status" },
  error: { wrapper: "alert-banner alert-banner--error", Icon: AlertCircle, role: "alert" },
  warning: { wrapper: "alert-banner alert-banner--warning", Icon: Info, role: "status" },
  info: { wrapper: "info-banner", Icon: Info, role: "status" }
};

/**
 * Accessible inline status feedback banner with optional dismiss trigger.
 */
export default function Toast({ variant = "info", message, onDismiss = null, className = "" }) {
  if (!message) return null;
  const config = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.info;
  const Icon = config.Icon;

  return (
    <div className={`${config.wrapper} ${className}`.trim()} role={config.role}>
      <Icon size={18} aria-hidden="true" className="flex-shrink-0 mt-0.5" />
      <span className="flex-1">{message}</span>
      {onDismiss ? (
        <button
          type="button"
          className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-black/10 flex-shrink-0"
          aria-label="Dismiss notice"
          onClick={onDismiss}
        >
          <X size={15} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
