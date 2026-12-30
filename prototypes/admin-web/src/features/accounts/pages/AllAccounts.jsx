import { useMemo, useState } from "react";
import { useAccounts } from "../../../hooks/useAccounts.js";
import { ACCOUNT_STATUS_LABELS, ACCOUNT_STATUSES, ROLE_LABELS, ROLES } from "../../../lib/constants.js";

export default function AllAccounts() {
  const { accounts } = useAccounts();
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const visibleAccounts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return accounts
      .filter((account) => account.role === ROLES.FARMER || account.role === ROLES.BUYER)
      .filter((account) => roleFilter === "all" || account.role === roleFilter)
      .filter((account) => {
        if (!normalizedQuery) return true;
        return [account.displayName, account.phone, account.location]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      });
  }, [accounts, query, roleFilter]);

  const stateClasses = {
    [ACCOUNT_STATUSES.APPROVED]: "bg-[#dcfce7] text-[#166534]",
    [ACCOUNT_STATUSES.PENDING]: "bg-[#fef3c7] text-[#b45309]",
    [ACCOUNT_STATUSES.REJECTED]: "bg-[#fee2e2] text-[#b91c1c]"
  };

  const roleClasses = {
    [ROLES.FARMER]: "text-[#1b5e20]",
    [ROLES.BUYER]: "text-[#1565c0]"
  };

  return (
    <main className="admin-user-management-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
      <header>
        <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">User management</h1>
        <p className="mt-1 text-[13px] leading-5 tracking-[0.1px] text-slate-600">Manage registered Farmers and Eligible Buyers across approval states.</p>
      </header>

      <section className="w-full overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white shadow-sm" aria-label="User management table">
        <div className="flex items-center justify-between gap-4 border-b border-[#e2e8f0] bg-slate-50 p-4 max-[700px]:items-stretch max-[700px]:flex-col">
          <label className="sr-only" htmlFor="user-search">Search by name or phone</label>
          <input
            id="user-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or phone..."
            className="min-h-10 w-72 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] leading-5 tracking-[0.1px] text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#1b5e20] focus:ring-1 focus:ring-[#1b5e20] max-[700px]:w-full"
          />
          <div className="flex items-center gap-2" role="group" aria-label="Filter users by role">
            {[{ label: "All", value: "all" }, { label: "Farmers", value: ROLES.FARMER }, { label: "Buyers", value: ROLES.BUYER }].map((filter) => (
              <button
                className={`rounded-full border px-3 py-1 text-xs font-semibold leading-4 tracking-[0.2px] ${roleFilter === filter.value ? "border-[#1b5e20] bg-[#1b5e20] !text-white" : "border-[#e2e8f0] bg-white text-slate-900"}`}
                key={filter.value}
                onClick={() => setRoleFilter(filter.value)}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-[#e2e8f0] bg-slate-50">
              <tr>
                {['Name', 'Role', 'Location', 'Account state'].map((heading) => <th className="px-4 py-3 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" key={heading} scope="col">{heading}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleAccounts.map((account) => (
                <tr className="hover:bg-slate-50" key={account.id}>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{account.displayName}</td>
                  <td className={`px-4 py-3 text-[13px] leading-5 tracking-[0.1px] ${roleClasses[account.role] ?? "text-slate-900"}`}>{ROLE_LABELS[account.role] ?? account.role}</td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{account.location ?? "Not provided"}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold leading-4 tracking-[0.2px] ${stateClasses[account.status] ?? "bg-slate-100 text-slate-700"}`}>{ACCOUNT_STATUS_LABELS[account.status] ?? account.status}</span></td>
                </tr>
              ))}
              {!visibleAccounts.length ? <tr><td className="px-4 py-8 text-center text-sm text-slate-600" colSpan="4">No users match your search.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
