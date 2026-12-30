export default function Button({
  type = "button",
  variant = "primary",
  fullWidth = false,
  loading = false,
  disabled = false,
  icon: Icon = null,
  className = "",
  children,
  ...props
}) {
  const classes = [
    "ui-button",
    `ui-button--${variant}`,
    fullWidth ? "ui-button--full" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {Icon && !loading ? <Icon size={18} aria-hidden="true" /> : null}
      {loading ? "Working..." : children}
    </button>
  );
}
