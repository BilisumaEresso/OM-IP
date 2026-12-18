import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import { ROLE_LABELS, ROLES } from "../../../lib/constants.js";
import AuthTopBar from "../components/AuthTopBar.jsx";
import RegisterForm from "../components/RegisterForm.jsx";

export default function Register() {
  const [searchParams] = useSearchParams();
  const requestedRole = searchParams.get("role");
  const role = requestedRole === ROLES.BUYER ? ROLES.BUYER : ROLES.FARMER;

  const { registerAccount } = useAuth();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const handleRegister = (payload) => {
    setErrorMessage("");
    try {
      registerAccount(payload);
      navigate("/pending-approval");
    } catch (error) {
      setErrorMessage(error.message || "Registration could not be completed.");
    }
  };

  return (
    <main className="auth-screen">
      <div>
        <AuthTopBar backTo="/role-select" backLabel="Back to role selection" />

        <section style={{ marginTop: "20px", marginBottom: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
            <h1 style={{ margin: 0, fontSize: "var(--text-xl)", color: "var(--color-ink)" }}>
              Create account
            </h1>
            <Badge variant={role === ROLES.BUYER ? "info" : "success"}>
              {ROLE_LABELS[role]}
            </Badge>
          </div>
          <p style={{ margin: "6px 0 0", fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.5 }}>
            Your details are reviewed by an administrator before marketplace access is enabled.
          </p>
        </section>

        <RegisterForm role={role} onSubmit={handleRegister} errorMessage={errorMessage} />
      </div>

      <div style={{ marginTop: "18px" }}>
        <Link to="/login">
          <Button variant="secondary" fullWidth>
            Already registered? Log in
          </Button>
        </Link>
      </div>
    </main>
  );
}
