import { Link } from "react-router";
import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";
import Button from "../../../components/ui/Button.jsx";

export default function BuyerDashboard() {
  return (
    <div>
      <MobileRoutePlaceholder
        eyebrow="Buyer home"
        title="Find Produce"
        description="Discover bulk listings in Kuntal (100 kg), search by crop/location, and compare prices."
        requirementIds="FR-06, FR-07, UC-04"
        milestone="Milestone 4"
      />
      <div className="page-container" style={{ paddingTop: 0, display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <Link to="/buyer/marketplace">
          <Button variant="buyer">Browse Marketplace Route</Button>
        </Link>
        <Link to="/buyer/market-prices">
          <Button variant="outline">Market Prices Route</Button>
        </Link>
      </div>
    </div>
  );
}
