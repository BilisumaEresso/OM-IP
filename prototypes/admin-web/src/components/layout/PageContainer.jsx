import Breadcrumb from "./Breadcrumb.jsx";

export default function PageContainer({ title, description = "", breadcrumbs = [], actions = null, children }) {
  return (
    <main className="page-container">
      <Breadcrumb items={breadcrumbs} />
      <header
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "20px"
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "var(--text-xl)", lineHeight: 1.2, color: "var(--color-ink)" }}>
            {title}
          </h1>
          {description ? (
            <p style={{ margin: "6px 0 0", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
              {description}
            </p>
          ) : null}
        </div>
        {actions}
      </header>
      {children}
    </main>
  );
}
