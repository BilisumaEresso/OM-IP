import { useId } from "react";

export default function Select({
  id,
  label,
  options = [],
  placeholder = "",
  error,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className={`ui-field ${className}`.trim()}>
      {label ? (
        <label className="ui-field__label" htmlFor={selectId}>
          {label}
        </label>
      ) : null}
      <select
        id={selectId}
        className="ui-field__select"
        aria-invalid={Boolean(error) || undefined}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((opt) => {
          const item = typeof opt === "string" ? { value: opt, label: opt } : opt;
          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>
      {error ? (
        <span className="ui-field__error" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
