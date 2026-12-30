import { X } from "lucide-react";

/**
 * Pill chip supporting selectable filter toggle and removable active filter modes.
 */
export default function Chip({
  label,
  selected = false,
  removable = false,
  count = null,
  icon: Icon = null,
  onClick,
  onRemove,
  className = ""
}) {
  if (removable) {
    return (
      <span className={`ui-chip ui-chip--removable ${className}`.trim()}>
        {Icon ? <Icon size={14} aria-hidden="true" /> : null}
        <span>{label}</span>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-0.5 hover:bg-black/10"
          aria-label={`Remove ${label} filter`}
          onClick={onRemove}
        >
          <X size={14} aria-hidden="true" />
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`ui-chip ${selected ? "ui-chip--active" : ""} ${className}`.trim()}
    >
      {Icon ? <Icon size={14} aria-hidden="true" /> : null}
      <span>{label}</span>
      {count !== null && count !== undefined ? (
        <span className="opacity-80">({count})</span>
      ) : null}
    </button>
  );
}
