import { useId } from "react";

/**
 * Accessible horizontal segmented tab switcher aligned with Stitch tabs.html.
 */
export default function Tabs({
  items = [],
  activeKey,
  onChange,
  ariaLabel = "View tabs",
  className = "",
  children
}) {
  const baseId = useId();

  const handleKeyDown = (event, index) => {
    if (!items.length) return;
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    if (nextIndex !== null) {
      event.preventDefault();
      onChange?.(items[nextIndex].key);
    }
  };

  const activeItem = items.find((item) => item.key === activeKey) ?? items[0];

  return (
    <div className={className}>
      <div role="tablist" aria-label={ariaLabel} className="ui-tabs-list">
        {items.map((item, index) => {
          const isSelected = item.key === activeItem?.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.key}`}
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel`}
              tabIndex={isSelected ? 0 : -1}
              className={`ui-tab ${isSelected ? "ui-tab--active" : ""}`.trim()}
              onClick={() => onChange?.(item.key)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span>{item.label}</span>
              {item.count !== undefined && item.count !== null ? (
                <span className="ml-1 text-xs opacity-80">({item.count})</span>
              ) : null}
            </button>
          );
        })}
      </div>

      {children ? (
        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={activeItem ? `${baseId}-tab-${activeItem.key}` : undefined}
          tabIndex={0}
          className="mt-3"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
