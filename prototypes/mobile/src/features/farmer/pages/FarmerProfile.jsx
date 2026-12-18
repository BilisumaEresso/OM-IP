import { useNavigate } from "react-router";
import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuth } from "../../../hooks/useAuth.js";

export default function FarmerProfile() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <MobileRoutePlaceholder
        eyebrow="Account & settings"
        title="Farmer Profile"
        description="View synthetic farmer profile details, approval status, and demo session controls."
        requirementIds="FR-02, BR-15"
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
