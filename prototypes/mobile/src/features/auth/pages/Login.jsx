import { useState } from "react";
import { Link, useNavigate } from "react-router";
import Button from "../../../components/ui/Button.jsx";
import { userRepository } from "../../../data/repositories/user.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { ACCOUNT_STATUSES, ROLES } from "../../../lib/constants.js";
import AuthTopBar from "../components/AuthTopBar.jsx";
import LoginForm from "../components/LoginForm.jsx";

const FEATURED_SEED_IDS = new Set([
  "demo-farmer-01",
  "demo-buyer-01",
  "demo-farmer-pending",
  "demo-buyer-rejected"
]);

export default function Login() {
  const { signInWithHandle } = useAuth();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const seededUsers = userRepository
    .getAll()
    .filter((u) => FEATURED_SEED_IDS.has(u.id));

  const handleLogin = ({ demoHandle }) => {
    setErrorMessage("");
    try {
      const nextSession = signInWithHandle(demoHandle);
      if (nextSession.status !== ACCOUNT_STATUSES.APPROVED) {
        navigate("/pending-approval");
        return;
      }
      navigate(nextSession.role === ROLES.FARMER ? "/farmer" : "/buyer");
    } catch (error) {
      setErrorMessage(error.message || "Unable to sign in with that handle.");
    }
  };

  return (
    <main className="auth-screen">
      <div>
        <AuthTopBar backTo="/" backLabel="Back to welcome" />

        <section style={{ marginTop: "20px", marginBottom: "18px" }}>
          <h1 style={{ margin: "0 0 6px", fontSize: "var(--text-xl)", color: "var(--color-ink)" }}>
            Log in to OmishGo
          </h1>
          <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--color-muted)", lineHeight: 1.5 }}>
            Enter your synthetic demo handle or select a seeded demo persona below.
          </p>
        </section>

        <LoginForm
          seededUsers={seededUsers}
          onSubmit={handleLogin}
          errorMessage={errorMessage}
        />
      </div>

      <div style={{ display: "grid", gap: "10px", marginTop: "20px" }}>
        <Link to="/help">
          <Button variant="ghost" fullWidth>
            Need help signing in?
          </Button>
        </Link>
        <Link to="/role-select">
          <Button variant="secondary" fullWidth>
            Create new account
          </Button>
        </Link>
      </div>
    </main>
  );
}
