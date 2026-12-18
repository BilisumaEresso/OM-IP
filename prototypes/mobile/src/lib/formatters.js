import { UNIT, UNIT_LABEL } from "./constants.js";

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC"
});

/**
 * Formats an amount using the standardized `amount ETB` convention (e.g. "11,400 ETB").
 */
export function formatETB(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num < 0) return "—";
  return `${numberFormatter.format(num)} ETB`;
}

/**
 * Formats a unit price as `amount ETB / Kuntal`.
 */
export function formatPricePerUnit(amount, unit = UNIT) {
  const formatted = formatETB(amount);
  if (formatted === "—") return "—";
  return `${formatted} / ${unit || UNIT}`;
}

/**
 * Formats quantity using Kuntal (100 kg) measurement conventions.
 */
export function formatQuantity(quantity, { includeWeight = false } = {}) {
  const num = Number(quantity);
  if (!Number.isFinite(num) || num < 0) return "—";
  const unitText = includeWeight ? UNIT_LABEL : UNIT;
  return `${numberFormatter.format(num)} ${unitText}`;
}

/**
 * Formats an ISO date or YYYY-MM-DD string safely in UTC without local-timezone day drift.
 */
export function formatDate(value) {
  if (!value) return "Date unavailable";
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? `${value}T00:00:00Z` : value;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return dateFormatter.format(parsed);
}
