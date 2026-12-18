import AdminRoutePlaceholder from "../../../components/layout/AdminRoutePlaceholder.jsx";

export default function PendingAccounts() {
  return (
    <AdminRoutePlaceholder
      title="Account Review Queue"
      description="Review registration profiles before granting marketplace access."
      requirementIds="FR-03, UC-02, BR-03"
    />
  );
}
