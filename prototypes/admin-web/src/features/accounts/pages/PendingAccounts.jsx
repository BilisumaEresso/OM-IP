import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useAccounts } from "../../../hooks/useAccounts.js";
import { ACCOUNT_STATUSES, ROLE_LABELS } from "../../../lib/constants.js";
import { formatDate } from "../../../lib/formatters.js";

export default function PendingAccounts() {
  const { accounts } = useAccounts();
  const [query, setQuery] = useState("");

  const pendingAccounts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return accounts
      .filter((account) => account.status === ACCOUNT_STATUSES.PENDING)
      .filter((account) => {
        if (!normalizedQuery) return true;
        return [account.displayName, account.location, ROLE_LABELS[account.role] ?? account.role]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      });
  }, [accounts, query]);

  const pendingCount = accounts.filter((account) => account.status === ACCOUNT_STATUSES.PENDING).length;

  return (
    <main className="admin-account-review-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">Account review queue</h1>
          <p className="mt-1 text-[13px] leading-5 tracking-[0.1px] text-slate-600">Review registration profiles and documents before granting marketplace access.</p>
        </div>
      </header>

      <section className="w-full overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white shadow-sm" aria-label="Pending account review table">
        <div className="flex items-center justify-between gap-4 border-b border-[#e2e8f0] bg-slate-50 p-4 max-[600px]:items-stretch max-[600px]:flex-col">
          <label className="sr-only" htmlFor="applicant-search">Search applicants</label>
          <input
            id="applicant-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search applicants..."
            className="min-h-10 w-72 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] leading-5 tracking-[0.1px] text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#1b5e20] focus:ring-1 focus:ring-[#1b5e20] max-[600px]:w-full"
          />
          <span className="text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600">{pendingCount} pending accounts</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-[#e2e8f0] bg-slate-50">
              <tr>
                <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Applicant</th>
                <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Phone</th>
                <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Role</th>
                <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Submitted</th>
                <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">State</th>
                <th className="px-4 py-2 text-right text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pendingAccounts.map((account) => (
                <tr className="hover:bg-slate-50" key={account.id}>
                  <td className="px-4 py-2 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{account.displayName} • {account.location}</td>
                  <td className="px-4 py-2 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{account.phone ?? "Not provided"}</td>
                  <td className={`px-4 py-2 text-[13px] leading-5 tracking-[0.1px] ${account.role === "buyer" ? "text-[#1565c0]" : "text-[#1b5e20]"}`}>{ROLE_LABELS[account.role] ?? account.role}</td>
                  <td className="px-4 py-2 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{formatDate(account.submittedAt)}</td>
                  <td className="px-4 py-2"><span className="rounded-full bg-[#fef3c7] px-2 py-1 text-xs font-semibold leading-4 tracking-[0.2px] text-[#b45309]">Pending approval</span></td>
                  <td className="px-4 py-2 text-right"><Link className="rounded-[12px] bg-[#1b5e20] px-2 py-1 text-xs font-semibold leading-4 tracking-[0.2px] !text-white" to={`/accounts/${account.id}`}>Review</Link></td>
                </tr>
              ))}
              {!pendingAccounts.length ? (
                <tr><td className="px-4 py-8 text-center text-sm text-slate-600" colSpan="6">No pending accounts match your search.</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
