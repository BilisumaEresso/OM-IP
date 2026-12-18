import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";

export default function FarmerOrders() {
  return (
    <MobileRoutePlaceholder
      eyebrow="Order requests"
      title="Farmer Order Requests"
      description="Review incoming buyer requests and accept, propose changes, or reject."
      requirementIds="FR-10, FR-15, BR-09, UC-06"
      milestone="Milestone 3"
    />
  );
}
