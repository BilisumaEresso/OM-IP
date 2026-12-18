import { Link } from "react-router";
import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function FarmerDashboard() {
  return (
    <div>
      <MobileRoutePlaceholder
        eyebrow="Farmer home"
        title="Farmer Dashboard"
        description="Summary of active listings, order requests, unread messages, and offline drafts."
        requirementIds="FR-04, FR-10, FR-18"
        milestone="Milestone 3"
      />
      <div className="page-container" style={{ paddingTop: 0, display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <Link to="/farmer/listings/new">
          <Button variant="primary">Create Listing Route</Button>
        </Link>
        <Link to="/farmer/market-prices">
          <Button variant="outline">Market Prices Route</Button>
        </Link>
      </div>
    </div>
  );
}
