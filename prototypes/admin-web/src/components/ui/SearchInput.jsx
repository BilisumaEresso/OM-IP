import { Search } from "lucide-react";

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  ariaLabel = "Search records"
}) {
  return (
    <div style={{ position: "relative", minWidth: "220px", flex: "1 1 260px" }}>
      <Search
        size={16}
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          color: "var(--color-muted)",
          pointerEvents: "none"
        }}
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="ui-field__input"
        style={{ paddingLeft: "36px" }}
      />
    </div>
  );
}
