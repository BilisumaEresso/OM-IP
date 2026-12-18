import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import Sidebar from "../components/layout/Sidebar.jsx";
import DataTable from "../components/ui/DataTable.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { AuthProvider } from "../app/providers.jsx";
import { ACCOUNT_STATUSES } from "../lib/constants.js";

describe("admin reusable UI primitives and layout", () => {
  it("renders DataTable rows and empty state fallback", () => {
    const columns = [
      { key: "name", header: "Applicant" },
      { key: "status", header: "State", render: (row) => <StatusBadge status={row.status} /> }
    ];

    const { rerender } = render(
      <DataTable
        columns={columns}
        rows={[{ id: "u1", name: "Kifle Daba", status: ACCOUNT_STATUSES.PENDING }]}
      />
    );
    expect(screen.getByText("Kifle Daba")).toBeInTheDocument();
    expect(screen.getByText("Pending approval")).toBeInTheDocument();

    rerender(<DataTable columns={columns} rows={[]} emptyTitle="No applicants" />);
    expect(screen.getByText("No applicants")).toBeInTheDocument();
  });

  it("renders StatCard and English-only admin navigation", () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <StatCard label="Pending accounts" value={2} badgeText="Needs review" />
          <Sidebar />
        </AuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByText("Pending accounts")).toBeInTheDocument();
    expect(screen.getByText("Account review")).toBeInTheDocument();
    expect(screen.getByText("Market prices")).toBeInTheDocument();
    expect(screen.queryByText(/Amharic|Oromo/i)).not.toBeInTheDocument();
  });
});
