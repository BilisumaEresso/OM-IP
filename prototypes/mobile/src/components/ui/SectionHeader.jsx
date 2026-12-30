import { Link } from "react-router";

/**
 * Consistent section title bar with optional trailing navigation link or action button.
 */
export default function SectionHeader({
  title,
  actionLabel = "",
  actionTo = null,
  onAction = null,
  className = ""
}) {
  return (
    <div className={`flex items-center justify-between gap-2 ${className}`.trim()}>
      <h2 className="m-0 text-[18px] font-semibold leading-6 text-on-surface">
        {title}
      </h2>
      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="text-[13px] font-semibold hover:underline flex-shrink-0"
          style={{ color: "var(--color-role, var(--color-farmer))" }}
        >
          {actionLabel}
        </Link>
      ) : null}
      {actionLabel && !actionTo && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="text-[13px] font-semibold bg-transparent border-0 p-1 hover:underline flex-shrink-0"
          style={{ color: "var(--color-role, var(--color-farmer))" }}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
