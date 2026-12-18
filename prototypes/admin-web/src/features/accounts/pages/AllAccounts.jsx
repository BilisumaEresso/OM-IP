import AdminRoutePlaceholder from "../../../components/layout/AdminRoutePlaceholder.jsx";

export default function AllAccounts() {
  return (
    <AdminRoutePlaceholder
      title="User Management"
      description="Browse registered Farmers and Eligible Buyers across approval states."
      requirementIds="FR-02, FR-03, FR-16, UC-08"
    />
  );
}
