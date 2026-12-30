const VARIANT_CLASSES = {
  default: "",
  muted: "ui-card--muted",
  farmer: "ui-card--farmer",
  buyer: "ui-card--buyer",
  warning: "ui-card--warning"
};

/**
 * Tonal surface container aligned with Stitch card variants (elevated, action, interactive).
 */
export default function Card({
  as = "section",
  variant = "default",
  interactive = false,
  noPadding = false,
  className = "",
  children,
  ...props
}) {
  const Component = as;
  const classes = [
    "ui-card",
    VARIANT_CLASSES[variant] ?? "",
    interactive ? "ui-card--interactive" : "",
    noPadding ? "p-0 overflow-hidden" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
