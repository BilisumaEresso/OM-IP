import AdminRoutePlaceholder from "../../../components/layout/AdminRoutePlaceholder.jsx";

export default function PriceRecords() {
  return (
    <AdminRoutePlaceholder
      title="Market Price Records"
      description="Manage market-observed, listing (asking), and completed-order price records with provenance."
      requirementIds="FR-12, FR-13, FR-16, BR-13, BR-14"
    />
  );
}
