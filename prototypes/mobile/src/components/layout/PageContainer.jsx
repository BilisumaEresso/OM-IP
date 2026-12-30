/**
 * Standard 1-column mobile page content container with 16px horizontal padding
 * and Stitch-aligned typography hierarchy.
 */
export default function PageContainer({
  eyebrow = "",
  title = "",
  description = "",
  headerAction = null,
  className = "",
  children
}) {
  return (
    <main className={`page-container ${className}`.trim()}>
      {eyebrow || title || description || headerAction ? (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            {eyebrow ? (
              <p
                className="m-0 mb-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: "var(--color-role, var(--color-farmer))" }}
              >
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h1 className="m-0 text-[22px] font-bold leading-7 text-on-surface">
                {title}
              </h1>
            ) : null}
            {description ? (
              <p className="m-0 mt-1.5 text-[13px] leading-5 text-on-surface-variant">
                {description}
              </p>
            ) : null}
          </div>
          {headerAction ? <div className="flex-shrink-0">{headerAction}</div> : null}
        </header>
      ) : null}
      {children}
    </main>
  );
}
