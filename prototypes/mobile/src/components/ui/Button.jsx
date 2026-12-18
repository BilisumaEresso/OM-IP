export default function Button({
  type = "button",
  variant = "primary",
  fullWidth = false,
  loading = false,
  disabled = false,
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
      {loading ? "Working..." : children}
    </button>
  );
}
