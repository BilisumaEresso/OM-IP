import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";

export default function MarketPrices() {
  return (
    <MobileRoutePlaceholder
      eyebrow="Market prices"
      title="Market Price Information"
      description="Compare market-observed, listing (asking), and completed-order prices separately with provenance."
      requirementIds="FR-12, FR-13, FR-14, UC-07"
      milestone="Milestone 4"
    />
  );
}
