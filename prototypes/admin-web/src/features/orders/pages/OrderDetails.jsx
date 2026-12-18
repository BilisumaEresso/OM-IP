import AdminRoutePlaceholder from "../../../components/layout/AdminRoutePlaceholder.jsx";

export default function OrderDetails() {
  return (
    <AdminRoutePlaceholder
      title="Order Overview Detail"
      description="Read-only inspection of order request status and manual transport terms."
      requirementIds="FR-10, FR-16, BR-11"
    />
  );
}
