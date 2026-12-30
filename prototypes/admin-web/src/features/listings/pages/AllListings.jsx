import { useMemo, useState } from "react";
import { useListings } from "../../../hooks/useListings.js";
import { LISTING_STATUSES } from "../../../lib/constants.js";
import { formatPricePerUnit, formatQuantity } from "../../../lib/formatters.js";

export default function AllListings() {
  const { listings } = useListings();
  const [query, setQuery] = useState("");

  const publishedListings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return listings
      .filter((listing) => listing.status === LISTING_STATUSES.AVAILABLE)
      .filter((listing) => {
        if (!normalizedQuery) return true;
        return [listing.product, listing.farmerName, listing.location]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      });
  }, [listings, query]);

  return (
    <main className="admin-listings-oversight-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
      <header>
        <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">Listings oversight</h1>
        <p className="mt-1 text-[13px] leading-5 tracking-[0.1px] text-slate-600">Review published produce listings, quantities, and asking prices.</p>
      </header>

      <section className="w-full overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white shadow-sm" aria-label="Published listings table">
        <div className="flex items-center justify-between gap-4 border-b border-[#e2e8f0] bg-slate-50 p-4 max-[700px]:items-stretch max-[700px]:flex-col">
          <label className="sr-only" htmlFor="listing-search">Search crop or farmer</label>
          <input
            id="listing-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search crop or farmer..."
            className="min-h-10 w-72 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] leading-5 tracking-[0.1px] text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#1b5e20] focus:ring-1 focus:ring-[#1b5e20] max-[700px]:w-full"
          />
          <span className="text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600">{publishedListings.length} published listings</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-[#e2e8f0] bg-slate-50">
              <tr>
                {['Crop', 'Farmer', 'Quantity & Min', 'Asking price', 'Location'].map((heading) => <th className="px-4 py-3 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" key={heading} scope="col">{heading}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {publishedListings.map((listing) => (
                <tr className="hover:bg-slate-50" key={listing.id}>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{listing.product}</td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{listing.farmerName}</td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{formatQuantity(listing.availableQuantity)} (Min {formatQuantity(listing.farmerMinimumQuantity)})</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <span className="tabular-nums text-[13px] leading-5 tracking-[0.1px] text-slate-900">{formatPricePerUnit(listing.askingPriceETB, listing.unit)}</span>
                      <span className="rounded-full bg-[#dbeafe] px-3 py-1 text-xs font-semibold leading-4 tracking-[0.2px] text-[#1d4ed8]">Listing (asking)</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{listing.location ?? "Not provided"}</td>
                </tr>
              ))}
              {!publishedListings.length ? <tr><td className="px-4 py-8 text-center text-sm text-slate-600" colSpan="5">No published listings match your search.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
