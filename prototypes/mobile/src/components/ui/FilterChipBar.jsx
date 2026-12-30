import Chip from "./Chip.jsx";

/**
 * Horizontally scrollable filter chip bar with 0 horizontal page overflow.
 */
export default function FilterChipBar({
  options = [],
  value = "",
  onChange,
  ariaLabel = "Filter options",
  className = ""
}) {
  return (
    <div role="group" aria-label={ariaLabel} className={`chip-scroll-row ${className}`.trim()}>
      {options.map((item) => {
        const option = typeof item === "string" ? { value: item, label: item } : item;
        const isSelected = option.value === value;
        return (
          <Chip
            key={option.value}
            label={option.label}
            count={option.count ?? null}
            icon={option.icon ?? null}
            selected={isSelected}
            onClick={() => onChange?.(option.value)}
          />
        );
      })}
    </div>
  );
}
