import AdminRoutePlaceholder from "../../../components/layout/AdminRoutePlaceholder.jsx";

export default function AllOrders() {
  return (
    <AdminRoutePlaceholder
      title="Orders Overview (Read-Only)"
      description="Oversee order request statuses and manual transport details without handling payments."
      requirementIds="FR-10, FR-16, BR-11, BR-12"
    />
  );
}
