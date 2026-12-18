import MobileRoutePlaceholder from "../../../components/layout/MobileRoutePlaceholder.jsx";

export default function OrderDetails() {
  return (
    <MobileRoutePlaceholder
      eyebrow="Order details"
      title="Order & Manual Transport Details"
      description="Inspect requested Kuntal quantity, agreed terms, and manually arranged pickup/destination."
      requirementIds="FR-10, FR-15, BR-11, BR-12"
      milestone="Milestone 3–4"
    />
  );
}
