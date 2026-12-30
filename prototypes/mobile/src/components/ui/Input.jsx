import { useId } from "react";

export default function Input({
  id,
  label,
  hint,
  error,
  icon: Icon = null,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`ui-field ${className}`.trim()}>
      {label ? (
        <label className="ui-field__label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <div className="relative flex items-center">
        {Icon ? (
          <Icon
            size={18}
            aria-hidden="true"
            className="absolute left-3.5 text-on-surface-variant pointer-events-none"
          />
        ) : null}
        <input
          id={inputId}
          className={`ui-field__input ${Icon ? "pl-10" : ""} ${error ? "ui-field__input--error" : ""}`.trim()}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          {...props}
        />
      </div>
      {hint ? (
        <span id={hintId} className="ui-field__hint">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={errorId} className="ui-field__error" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
