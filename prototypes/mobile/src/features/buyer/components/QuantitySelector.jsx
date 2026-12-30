import { Minus, Plus } from "lucide-react";
import { UNIT_LABEL } from "../../../lib/constants.js";
import { validateOrderQuantity } from "../../../lib/validators.js";

/**
 * Bulk quantity selector enforcing platform minimum, farmer minimum, and available stock (BR-05–BR-08).
 */
export default function QuantitySelector({
  value,
  onChange,
  farmerMinimumQuantity = 1,
  platformMinimumQuantity = 1,
  availableQuantity = 0,
  error = ""
}) {
  const effectiveMin = Math.max(
    Number(farmerMinimumQuantity) || 1,
    Number(platformMinimumQuantity) || 1
  );

  const check = validateOrderQuantity({
    requestedQuantity: value,
    farmerMinimumQuantity,
    platformMinimumQuantity,
    availableQuantity
  });

  const displayError = error || (value !== "" && !check.valid ? check.errors[0] : "");
  const numericValue = Number(value);

  function step(delta) {
    const base = Number.isFinite(numericValue) && numericValue > 0 ? numericValue : effectiveMin;
    const next = Math.max(1, Math.min(availableQuantity || base, base + delta));
    onChange(String(next));
  }

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="order-quantity-input"
          className="text-[13px] font-semibold text-on-surface"
        >
          Requested quantity ({UNIT_LABEL})
        </label>
        <span className="text-[11px] font-medium text-on-surface-variant tabular-nums">
          Max {availableQuantity} Kuntal
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => step(-1)}
          className="w-11 h-11 rounded-xl border border-border bg-surface flex items-center justify-center text-on-surface hover:bg-surface-container flex-shrink-0"
        >
          <Minus size={18} aria-hidden="true" />
        </button>

        <input
          id="order-quantity-input"
          name="requestedQuantity"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(displayError)}
          aria-describedby="order-quantity-rules order-quantity-error"
          className={`flex-1 min-w-0 h-11 rounded-xl border px-3 text-center text-[16px] font-bold tabular-nums bg-surface text-on-surface ${
            displayError ? "border-status-rejected" : "border-border"
          }`}
        />

        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => step(1)}
          className="w-11 h-11 rounded-xl border border-border bg-surface flex items-center justify-center text-on-surface hover:bg-surface-container flex-shrink-0"
        >
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>

      <p id="order-quantity-rules" className="m-0 text-[12px] text-on-surface-variant leading-4">
        Platform min: <strong>{platformMinimumQuantity}</strong> · Farmer min:{" "}
        <strong>{farmerMinimumQuantity}</strong> · Effective min:{" "}
        <strong>{effectiveMin} Kuntal</strong>
      </p>

      {displayError ? (
        <p id="order-quantity-error" role="alert" className="m-0 text-[12px] font-medium text-status-rejected">
          {displayError}
        </p>
      ) : null}
    </div>
  );
}
