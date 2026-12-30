export default function Badge({ variant = "neutral", icon: Icon = null, className = "", children }) {
  return (
    <span className={`ui-badge ui-badge--${variant} ${className}`.trim()}>
      {Icon ? <Icon size={13} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
