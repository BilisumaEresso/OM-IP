import { Link } from "react-router";
import { useAccounts } from "../../../hooks/useAccounts.js";
import { useListings } from "../../../hooks/useListings.js";
import { useOrders } from "../../../hooks/useOrders.js";
import { ACCOUNT_STATUSES, LISTING_STATUSES, ROLE_LABELS } from "../../../lib/constants.js";

export default function Dashboard() {
  const { accounts } = useAccounts();
  const { listings } = useListings();
  const { orders } = useOrders();

  const pendingAccounts = accounts.filter((account) => account.status === ACCOUNT_STATUSES.PENDING);
  const publishedListings = listings.filter((listing) => listing.status === LISTING_STATUSES.AVAILABLE);

  return (
    <main className="admin-dashboard-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">Dashboard</h1>
          <p className="mt-1 text-[13px] leading-5 tracking-[0.1px] text-slate-600">Overview of pending accounts, active listings, and order requests.</p>
        </div>
      </header>

      <section className="grid grid-cols-3 items-stretch gap-6 max-[720px]:grid-cols-1" aria-label="Dashboard summary">
        <SummaryCard
          label="Pending accounts"
          value={pendingAccounts.length}
          badge="Needs review"
          href="/accounts/pending"
          action="Open review queue →"
          valueClass="text-[#b45309]"
        />
        <SummaryCard
          label="Published listings"
          value={publishedListings.length}
          href="/listings"
          action="View listings →"
          valueClass="text-[#1b5e20]"
        />
        <SummaryCard
          label="Order requests"
          value={orders.length}
          href="/orders"
          action="View orders →"
          valueClass="text-slate-900"
        />
      </section>

      <section className="flex flex-col gap-2" aria-labelledby="pending-accounts-heading">
        <h2 id="pending-accounts-heading" className="font-semibold text-lg leading-[26px] text-slate-900">Recent pending accounts</h2>
        <div className="w-full overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Applicant</th>
                  <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Role</th>
                  <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Location</th>
                  <th className="px-4 py-2 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">State</th>
                  <th className="px-4 py-2 text-right text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" scope="col">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pendingAccounts.map((account) => (
                  <tr className="hover:bg-slate-50" key={account.id}>
                    <td className="px-4 py-2 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{account.displayName}</td>
                    <td className={`px-4 py-2 text-[13px] leading-5 tracking-[0.1px] ${account.role === "buyer" ? "text-[#1565c0]" : "text-[#1b5e20]"}`}>{ROLE_LABELS[account.role] ?? account.role}</td>
                    <td className="px-4 py-2 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{account.location}</td>
                    <td className="px-4 py-2"><span className="rounded-full bg-[#fef3c7] px-2 py-1 text-xs font-semibold leading-4 tracking-[0.2px] text-[#b45309]">Pending approval</span></td>
                    <td className="px-4 py-2 text-right"><Link className="rounded-[12px] bg-[#1b5e20] px-2 py-1 text-xs font-semibold leading-4 tracking-[0.2px] !text-white" to={`/accounts/${account.id}`}>Review</Link></td>
                  </tr>
                ))}
                {!pendingAccounts.length ? (
                  <tr><td className="px-4 py-6 text-center text-sm text-slate-600" colSpan="5">No pending accounts.</td></tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

function SummaryCard({ label, value, badge = "", href, action, valueClass }) {
  return (
    <article className="flex h-full flex-col justify-between gap-2 rounded-[16px] border border-[#e2e8f0] bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold leading-5 tracking-[0.1px] text-slate-600">{label}</span>
        {badge ? <span className="rounded-full bg-[#fef3c7] px-2 py-1 text-xs font-semibold leading-4 tracking-[0.2px] text-[#b45309]">{badge}</span> : null}
      </div>
      <p className={`m-0 text-[32px] font-bold leading-10 tracking-[-0.5px] tabular-nums ${valueClass}`}>{value}</p>
      <Link className="text-xs font-semibold leading-4 tracking-[0.2px] text-[#1b5e20]" to={href}>{action}</Link>
    </article>
  );
}
