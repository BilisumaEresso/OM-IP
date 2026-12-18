import { useState } from "react";
import { AlertCircle } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import Input from "../../../components/ui/Input.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import { ROLE_LABELS } from "../../../lib/constants.js";
import { validateLoginInput } from "../../../lib/validators.js";

export default function LoginForm({ seededUsers = [], onSubmit, errorMessage = "" }) {
  const [demoHandle, setDemoHandle] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleQuickFill = (user) => {
    setDemoHandle(user.demoHandle ?? user.id);
    setPassword("demo-passcode");
    setFieldErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const check = validateLoginInput({ demoHandle, password });
    setFieldErrors(check.fieldErrors);
    if (!check.valid) return;
    onSubmit({ demoHandle: demoHandle.trim(), password });
  };

  return (
    <div style={{ display: "grid", gap: "18px" }}>
      {seededUsers.length > 0 ? (
        <section className="ui-card" style={{ display: "grid", gap: "10px" }} aria-label="Quick-fill demo accounts">
          <strong style={{ fontSize: "var(--text-sm)", color: "var(--color-ink)" }}>
            Quick-fill seeded demo accounts
          </strong>
          <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
            Tap a synthetic persona to test approved, pending, or rejected login flows.
          </p>
          <div style={{ display: "grid", gap: "8px" }}>
            {seededUsers.map((user) => (
              <button
                key={user.id}
                type="button"
                className="demo-chip-button"
                style={{ justifyContent: "space-between", width: "100%" }}
                onClick={() => handleQuickFill(user)}
              >
                <span style={{ textAlign: "left" }}>
                  <span style={{ display: "block", fontWeight: 700, color: "var(--color-ink)" }}>
                    {user.displayName} ({ROLE_LABELS[user.role]})
                  </span>
                  <span style={{ display: "block", fontSize: "11px", color: "var(--color-muted)" }}>
                    Handle: {user.demoHandle}
                  </span>
                </span>
                <StatusBadge status={user.status} />
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }} noValidate>
        {errorMessage ? (
          <div className="alert-banner alert-banner--error" role="alert">
            <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
            <span>{errorMessage}</span>
          </div>
        ) : null}

        <Input
          label="Demo handle or synthetic contact ID"
          placeholder="e.g. DEMO-FRM-01"
          value={demoHandle}
          onChange={(e) => setDemoHandle(e.target.value)}
          error={fieldErrors.demoHandle}
          autoComplete="username"
        />

        <Input
          type="password"
          label="Demo password"
          placeholder="Enter any demo password"
          hint="Demo authentication only — no real credentials or server verification."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          autoComplete="current-password"
        />

        <Button type="submit" variant="primary" fullWidth>
          Log in
        </Button>
      </form>
    </div>
  );
}
