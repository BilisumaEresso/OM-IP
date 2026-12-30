import { Search, SlidersHorizontal, X } from "lucide-react";

/**
 * Pill search bar matching Stitch Buyer Home search input with optional filter trigger.
 */
export default function SearchBar({
  value = "",
  onChange,
  placeholder = "Search crops, locations...",
  ariaLabel = "Search produce listings",
  onOpenFilters = null,
  activeFilterCount = 0,
  className = ""
}) {
  return (
    <div className={`ui-search-bar ${className}`.trim()}>
      <Search size={19} className="text-on-surface-variant flex-shrink-0" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="ui-search-bar__input"
      />
      {value ? (
        <button
          type="button"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-surface-muted"
          aria-label="Clear search"
          onClick={() => onChange?.("")}
        >
          <X size={16} aria-hidden="true" />
        </button>
      ) : null}
      {onOpenFilters ? (
        <button
          type="button"
          className="relative inline-flex items-center justify-center min-w-[40px] min-h-[38px] pl-2.5 border-l border-border hover:opacity-80"
          style={{ color: "var(--color-role, var(--color-buyer))" }}
          aria-label={activeFilterCount > 0 ? `Open filters (${activeFilterCount} active)` : "Open filters"}
          onClick={onOpenFilters}
        >
          <SlidersHorizontal size={18} aria-hidden="true" />
          {activeFilterCount > 0 ? (
            <span
              className="ml-1 min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-bold text-white flex items-center justify-center"
              style={{ background: "var(--color-role, var(--color-buyer))" }}
            >
              {activeFilterCount}
            </span>
          ) : null}
        </button>
      ) : null}
    </div>
  );
}
