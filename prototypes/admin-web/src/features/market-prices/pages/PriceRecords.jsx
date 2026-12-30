import { useMemo, useState } from "react";
import { priceRepository } from "../../../data/repositories/price.repository.js";
import { usePrices } from "../../../hooks/usePrices.js";
import { PRICE_TYPE_LABELS, PRICE_TYPES } from "../../../lib/constants.js";
import { formatDate, formatPricePerUnit } from "../../../lib/formatters.js";
import { validatePriceRecord } from "../../../lib/validators.js";

export default function PriceRecords() {
  const { prices, refreshPrices } = usePrices();
  const [form, setForm] = useState({
    product: "",
    amountETB: "",
    priceType: PRICE_TYPES.MARKET_OBSERVED,
    source: "",
    observedOn: "2026-12-16",
    marketLocation: ""
  });
  const [selectedIds, setSelectedIds] = useState(() => prices[0] ? [prices[0].id] : []);
  const [errors, setErrors] = useState({});

  const allSelected = prices.length > 0 && selectedIds.length === prices.length;
  const priceTypeClasses = {
    [PRICE_TYPES.MARKET_OBSERVED]: "bg-[#dcfce7] text-[#166534]",
    [PRICE_TYPES.ASKING]: "bg-[#dbeafe] text-[#1d4ed8]",
    [PRICE_TYPES.COMPLETED_ORDER]: "bg-slate-100 text-slate-700"
  };

  const fields = useMemo(() => [
    { name: "product", label: "Crop", type: "text", placeholder: "e.g. White Teff" },
    { name: "amountETB", label: "Price (ETB / Kuntal)", type: "number", placeholder: "11200" },
    { name: "source", label: "Source", type: "text", placeholder: "e.g. Regional Market Desk" },
    { name: "observedOn", label: "Date", type: "date" },
    { name: "marketLocation", label: "Location", type: "text", placeholder: "e.g. Adama Central Market" }
  ], []);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function savePriceRecord(event) {
    event.preventDefault();
    const result = validatePriceRecord({ ...form, unit: "Kuntal" });
    if (!result.valid) {
      setErrors(result.fieldErrors);
      return;
    }

    const record = priceRepository.create({
      ...form,
      amountETB: Number(form.amountETB),
      unit: "Kuntal",
      isDemo: true
    });
    refreshPrices();
    setSelectedIds((current) => [record.id, ...current]);
    setForm({ product: "", amountETB: "", priceType: PRICE_TYPES.MARKET_OBSERVED, source: "", observedOn: "2026-12-16", marketLocation: "" });
    setErrors({});
  }

  function toggleRecord(id) {
    setSelectedIds((current) => current.includes(id) ? current.filter((selectedId) => selectedId !== id) : [...current, id]);
  }

  function toggleAll() {
    setSelectedIds(allSelected ? [] : prices.map((price) => price.id));
  }

  return (
    <main className="admin-market-price-records-page flex min-h-screen flex-1 flex-col gap-6 bg-[#f8faf8] p-8 max-[960px]:p-4">
      <header>
        <h1 className="font-bold text-[28px] leading-9 tracking-[-0.25px] text-slate-900">Market price records</h1>
        <p className="mt-1 text-[13px] leading-5 tracking-[0.1px] text-slate-600">Add and review price records with explicit price type, source, date, and location.</p>
      </header>

      <section className="flex flex-col gap-4 rounded-[16px] border border-[#e2e8f0] bg-white p-6 shadow-sm">
        <h2 className="text-[18px] font-semibold leading-6 tracking-[-0.1px] text-slate-900">Add price record</h2>
        <form className="grid grid-cols-3 gap-4 max-[800px]:grid-cols-2 max-[600px]:grid-cols-1" onSubmit={savePriceRecord}>
          {fields.slice(0, 2).map((field) => (
            <label className="flex flex-col gap-2" htmlFor={`price-${field.name}`} key={field.name}>
              <span className="text-xs font-semibold leading-4 tracking-[0.2px] text-slate-900">{field.label}</span>
              <input id={`price-${field.name}`} type={field.type} value={form[field.name]} onChange={(event) => updateField(field.name, event.target.value)} placeholder={field.placeholder} className="min-h-10 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] leading-5 tracking-[0.1px] text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#1b5e20] focus:ring-1 focus:ring-[#1b5e20]" />
              {errors[field.name] ? <span className="text-xs text-red-700">{errors[field.name]}</span> : null}
            </label>
          ))}
          <label className="flex flex-col gap-2" htmlFor="price-type">
            <span className="text-xs font-semibold leading-4 tracking-[0.2px] text-slate-900">Price type</span>
            <select id="price-type" value={form.priceType} onChange={(event) => updateField("priceType", event.target.value)} className="min-h-10 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] leading-5 tracking-[0.1px] text-slate-900 outline-none focus:border-[#1b5e20] focus:ring-1 focus:ring-[#1b5e20]">
              {Object.entries(PRICE_TYPE_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          {fields.slice(2).map((field) => (
            <label className="flex flex-col gap-2" htmlFor={`price-${field.name}`} key={field.name}>
              <span className="text-xs font-semibold leading-4 tracking-[0.2px] text-slate-900">{field.label}</span>
              <input id={`price-${field.name}`} type={field.type} value={form[field.name]} onChange={(event) => updateField(field.name, event.target.value)} placeholder={field.placeholder} className="min-h-10 rounded-[12px] border border-[#e2e8f0] bg-white px-4 py-1 text-[13px] leading-5 tracking-[0.1px] text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#1b5e20] focus:ring-1 focus:ring-[#1b5e20]" />
              {errors[field.name] ? <span className="text-xs text-red-700">{errors[field.name]}</span> : null}
            </label>
          ))}
          <div className="col-span-3 flex justify-end pt-1 max-[800px]:col-span-2 max-[600px]:col-span-1">
            <button className="min-h-11 rounded-[12px] bg-[#1b5e20] px-6 py-2 text-[14px] font-semibold leading-5 tracking-[0.1px] !text-white" type="submit">Save price record</button>
          </div>
        </form>
      </section>

      <section className="w-full overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white shadow-sm" aria-label="Market price records table">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-[#e2e8f0] bg-slate-50">
              <tr>
                <th className="w-10 px-4 py-3" scope="col"><input aria-label="Select all records" checked={allSelected} onChange={toggleAll} type="checkbox" /></th>
                {['Crop & Price', 'Price type', 'Source', 'Date & Location'].map((heading) => <th className="px-4 py-3 text-xs font-semibold leading-4 tracking-[0.2px] text-slate-600" key={heading} scope="col">{heading}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {prices.map((price) => (
                <tr className={selectedIds.includes(price.id) ? "bg-[#f0fdf4]" : "hover:bg-slate-50"} key={price.id}>
                  <td className="px-4 py-3"><input aria-label={`Select ${price.product} record`} checked={selectedIds.includes(price.id)} onChange={() => toggleRecord(price.id)} type="checkbox" /></td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-900">{price.product} • {formatPricePerUnit(price.amountETB, price.unit)}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold leading-4 tracking-[0.2px] ${priceTypeClasses[price.priceType] ?? "bg-slate-100 text-slate-700"}`}>{PRICE_TYPE_LABELS[price.priceType] ?? price.priceType}</span></td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{price.source}</td>
                  <td className="px-4 py-3 text-[13px] leading-5 tracking-[0.1px] text-slate-600">{formatDate(price.observedOn)} • {price.marketLocation}</td>
                </tr>
              ))}
              {!prices.length ? <tr><td className="px-4 py-8 text-center text-sm text-slate-600" colSpan="5">No price records available.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
