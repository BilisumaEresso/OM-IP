import AdminRoutePlaceholder from "../../../components/layout/AdminRoutePlaceholder.jsx";

export default function AddPriceRecord() {
  return (
    <AdminRoutePlaceholder
      title="Add Price Record"
      description="Record a new market price with explicit price type, Kuntal unit, source, date, and location."
      requirementIds="FR-12, FR-13, BR-14"
    />
  );
}
