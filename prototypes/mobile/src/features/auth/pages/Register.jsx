import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useAuth } from "../../../hooks/useAuth.js";
import { ROLE_LABELS, ROLES } from "../../../lib/constants.js";
import AuthLayout from "../../../components/layout/AuthLayout.jsx";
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

  const isBuyer = role === ROLES.BUYER;

  return (
    <AuthLayout
      backTo="/role-select"
      backLabel="Back to role selection"
      footer={
        <p className="m-0 text-[13px] text-center text-on-surface-variant">
          Already registered?{" "}
          <Link to="/login" className={`${isBuyer ? "text-buyer-primary" : "text-primary"} font-semibold hover:underline`}>
            Log in
          </Link>
        </p>
      }
    >
      <section className="grid gap-1 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="m-0 text-[26px] font-bold tracking-tight text-on-surface">
            Create account
          </h1>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold border ${
              isBuyer
                ? "bg-buyer-container text-buyer-text-deep border-buyer-border"
                : "bg-farmer-container text-farmer-text-deep border-farmer-border"
            }`}
          >
            {ROLE_LABELS[role]}
          </span>
        </div>
        <p className="m-0 text-[13px] text-on-surface-variant leading-5">
          Your details are reviewed by an administrator before marketplace access is enabled.
        </p>
      </section>

      <RegisterForm role={role} onSubmit={handleRegister} errorMessage={errorMessage} />
    </AuthLayout>
  );
}
