import AuthTopBar from "../../features/auth/components/AuthTopBar.jsx";

/**
 * Centered mobile shell for onboarding, login, registration, pending approval, and help flows.
 */
export default function AuthLayout({
  backTo = null,
  backLabel = "Go back",
  footer = null,
  justifyStart = false,
  children
}) {
  return (
    <div className="mobile-frame-canvas min-h-screen">
      <main
        className="auth-screen mobile-shell-frame"
        style={justifyStart ? { justifyContent: "flex-start" } : undefined}
      >
        <div>
          <AuthTopBar backTo={backTo} backLabel={backLabel} />
          <div className="mt-5">{children}</div>
        </div>
        {footer ? <footer className="mt-6 grid gap-2.5">{footer}</footer> : null}
      </main>
    </div>
  );
}
