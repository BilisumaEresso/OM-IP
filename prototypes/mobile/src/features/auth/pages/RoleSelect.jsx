import { useState } from "react";
import { ArrowRight, CheckCircle2, Circle, Store, Tractor } from "lucide-react";
import { Link, useNavigate } from "react-router";
import AuthLayout from "../../../components/layout/AuthLayout.jsx";
import Button from "../../../components/ui/Button.jsx";
import { ROLES } from "../../../lib/constants.js";

const ROLE_OPTIONS = [
  {
    role: ROLES.FARMER,
    title: "Farmer",
    subtitle: "Free for farmers",
    description:
      "Publish produce listings in Kuntal (100 kg), save offline drafts, respond to order requests, and view market prices.",
    Icon: Tractor,
    iconBg: "bg-primary",
    subtitleClass: "text-primary",
    titleClass: "text-farmer-text-deep",
    activeCard: "bg-farmer-container border-primary",
    inactiveCard: "bg-surface border-border hover:bg-farmer-container/40",
    checkClass: "text-primary"
  },
  {
    role: ROLES.BUYER,
    title: "Eligible Buyer",
    subtitle: "Bulk buyers • Approval required",
    description:
      "Search produce listings, message farmers directly, and submit order requests with manual pickup details.",
    Icon: Store,
    iconBg: "bg-buyer-primary",
    subtitleClass: "text-buyer-primary",
    titleClass: "text-buyer-text-deep",
    activeCard: "bg-buyer-container border-buyer-primary",
    inactiveCard: "bg-surface border-buyer-border hover:bg-buyer-container/40",
    checkClass: "text-buyer-primary"
  }
];

export default function RoleSelect() {
  const [selectedRole, setSelectedRole] = useState(ROLES.FARMER);
  const navigate = useNavigate();

  const isBuyer = selectedRole === ROLES.BUYER;

  return (
    <AuthLayout
      backTo="/"
      backLabel="Back to welcome"
      footer={
        <>
          <Button
            variant={isBuyer ? "buyer" : "primary"}
            fullWidth
            onClick={() => navigate(`/register?role=${selectedRole}`)}
          >
            <span>Continue as {isBuyer ? "Eligible Buyer" : "Farmer"}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Button>

          <Link to="/login">
            <Button variant="outline" fullWidth>
              Already have an account? Log in
            </Button>
          </Link>
        </>
      }
    >
      <section className="grid gap-1.5">
        <h1 className="m-0 text-[26px] font-bold leading-8 tracking-tight text-on-surface">
          How will you use OmishGo?
        </h1>
        <p className="m-0 text-[15px] text-on-surface-variant leading-5">
          Choose your role to register. New accounts remain pending until reviewed by an administrator.
        </p>
      </section>

      <div role="radiogroup" aria-label="Account role" className="grid gap-3 mt-5">
        {ROLE_OPTIONS.map((opt) => {
          const isSelected = selectedRole === opt.role;
          const IconComponent = opt.Icon;
          return (
            <button
              key={opt.role}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelectedRole(opt.role)}
              className={`w-full text-left border rounded-xl p-4 shadow-sm flex flex-col gap-2.5 cursor-pointer transition-colors ${
                isSelected ? opt.activeCard : opt.inactiveCard
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className={`w-12 h-12 rounded-xl ${opt.iconBg} text-white flex items-center justify-center flex-shrink-0`}>
                    <IconComponent size={24} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className={`text-[16px] font-semibold ${opt.titleClass}`}>
                      {opt.title}
                    </span>
                    <span className={`text-[12px] font-semibold ${opt.subtitleClass}`}>
                      {opt.subtitle}
                    </span>
                  </div>
                </div>
                {isSelected ? (
                  <CheckCircle2 size={22} className={opt.checkClass} aria-hidden="true" />
                ) : (
                  <Circle size={22} className="text-on-surface-variant" aria-hidden="true" />
                )}
              </div>
              <p className="m-0 text-[13px] text-on-surface-variant leading-5">
                {opt.description}
              </p>
            </button>
          );
        })}
      </div>
    </AuthLayout>
  );
}
