export default function PageContainer({ eyebrow = "", title = "", description = "", children }) {
  return (
    <main className="page-container">
      {eyebrow || title || description ? (
        <header style={{ marginBottom: "18px" }}>
          {eyebrow ? (
            <p
              style={{
                margin: "0 0 6px",
                fontSize: "var(--text-xs)",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--color-role, var(--color-farmer))"
              }}
            >
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h1 style={{ margin: 0, fontSize: "var(--text-xl)", lineHeight: 1.2, color: "var(--color-ink)" }}>
              {title}
            </h1>
          ) : null}
          {description ? (
            <p style={{ margin: "6px 0 0", fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.5 }}>
              {description}
            </p>
          ) : null}
        </header>
      ) : null}
      {children}
    </main>
  );
}
