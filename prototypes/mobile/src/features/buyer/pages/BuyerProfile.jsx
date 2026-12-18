import { useNavigate } from "react-router";
import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuth } from "../../../hooks/useAuth.js";

export default function BuyerProfile() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <MobileRoutePlaceholder
        eyebrow="Account & settings"
        title="Buyer Profile"
        description="View synthetic eligible buyer profile details and demo session controls."
        requirementIds="FR-02, BR-08, BR-15"
        milestone="Milestone 2"
      />
      <div className="page-container" style={{ paddingTop: 0 }}>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => {
            signOut();
            navigate("/");
          }}
        >
          Switch Demo Role / Log Out
        </Button>
      </div>
    </div>
  );
}
