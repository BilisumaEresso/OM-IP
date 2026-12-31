import { useState } from "react";
import { Link, useNavigate } from "react-router";
import Button from "../../../components/ui/Button.jsx";
import { userRepository } from "../../../data/repositories/user.repository.js";
import { useAuth } from "../../../hooks/useAuth.js";
import { ACCOUNT_STATUSES, ROLES } from "../../../lib/constants.js";
import AuthLayout from "../../../components/layout/AuthLayout.jsx";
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
    <AuthLayout
      backTo="/"
      backLabel="Back to welcome"
      footer={
        <Link to="/role-select">
          <Button variant="outline" fullWidth>
            Create new account
          </Button>
        </Link>
      }
    >
      <section className="grid gap-1 mb-4 pt-1">
        <h1 className="m-0 text-[26px] font-bold tracking-tight text-on-surface">
          Log in to OmishGo
        </h1>
        <p className="m-0 text-[15px] text-on-surface-variant leading-5">
          Enter your synthetic demo handle or select a seeded demo persona below.
        </p>
      </section>

      <LoginForm
        seededUsers={seededUsers}
        onSubmit={handleLogin}
        errorMessage={errorMessage}
      />

      <div className="flex justify-end mt-3">
        <Link to="/help" className="text-[13px] font-semibold text-primary hover:underline">
          Need help signing in?
        </Link>
      </div>
    </AuthLayout>
  );
}
