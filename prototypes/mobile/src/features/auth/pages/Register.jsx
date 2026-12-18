import { Link } from "react-router";
import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function Register() {
  return (
    <div style={{ maxWidth: "520px", margin: "0 auto", paddingTop: "12px" }}>
      <MobileRoutePlaceholder
        eyebrow="Onboarding"
        title="Create Account"
        description="Farmer and Eligible Buyer registration flow (English-only prototype)."
        requirementIds="FR-01, FR-03, UC-01"
        milestone="Milestone 2"
      />
      <div style={{ padding: "0 16px" }}>
        <Link to="/">
          <Button variant="secondary" fullWidth>
            Back to Demo Entry
          </Button>
        </Link>
      </div>
    </div>
  );
}
