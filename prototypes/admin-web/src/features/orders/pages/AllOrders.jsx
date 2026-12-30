import { useOrders } from "../../../hooks/useOrders.js";
import { ORDER_STATUS_LABELS, ORDER_STATUSES } from "../../../lib/constants.js";
import { formatQuantity } from "../../../lib/formatters.js";

export default function AllOrders() {
  const { orders } = useOrders();

  const statusClasses = {
    [ORDER_STATUSES.REQUESTED]: "bg-[#fef3c7] text-[#b45309]",
    [ORDER_STATUSES.ACCEPTED]: "bg-[#dcfce7] text-[#166534]",
    [ORDER_STATUSES.CHANGES_PROPOSED]: "bg-[#dbeafe] text-[#1d4ed8]",
    [ORDER_STATUSES.REJECTED]: "bg-[#fee2e2] text-[#b91c1c]",
    [ORDER_STATUSES.WITHDRAWN]: "bg-slate-100 text-slate-600",
    [ORDER_STATUSES.CLOSED]: "bg-slate-100 text-slate-600"
  };

  return (
    <main className="admin-orders-overview-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
      <header>
        <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">Orders overview (Read-only)</h1>
        <p className="mt-1 text-[13px] leading-5 tracking-[0.1px] text-slate-600">Payment is arranged directly between farmer and buyer outside OmishGo.</p>
      </header>

      <section className="w-full overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white shadow-sm" aria-label="Read-only orders table">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-[#e2e8f0] bg-slate-50">
              <tr>
                {['Order ID', 'Crop & Qty', 'Farmer / Buyer', 'Manual route', 'Status'].map((heading) => <th className="px-4 py-3 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" key={heading} scope="col">{heading}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr className="hover:bg-slate-50" key={order.id}>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{order.id}</td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{order.product} • {formatQuantity(order.requestedQuantity, { includeWeight: false })}</td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{order.farmerName} → {order.buyerName}</td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{order.transport?.pickupPoint ?? "Not provided"} → {order.transport?.destination ?? "Not provided"}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold leading-4 tracking-[0.2px] ${statusClasses[order.status] ?? "bg-slate-100 text-slate-700"}`}>{ORDER_STATUS_LABELS[order.status] ?? order.status}</span></td>
                </tr>
              ))}
              {!orders.length ? <tr><td className="px-4 py-8 text-center text-sm text-slate-600" colSpan="5">No orders available.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
