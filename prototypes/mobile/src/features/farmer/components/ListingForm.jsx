import { useMemo, useState } from "react";
import { Save, Upload } from "lucide-react";
import {
  Button,
  DisclosureBanner,
  Input,
  Select,
  Textarea
} from "../../../components/ui/index.js";
import {
  CROPS,
  DEMO_DISCLOSURES,
  LOCATIONS,
  UNIT_LABEL
} from "../../../lib/constants.js";
import { getPlatformMinimum, validateListingInput } from "../../../lib/validators.js";

/**
 * Reusable Create / Edit listing form enforcing Kuntal (100 kg), amount ETB,
 * platform & farmer minimums, and explicit local-draft vs publish distinction.
 */
export default function ListingForm({
  initialValues = null,
  defaultLocation = "",
  isOnline = true,
  onSubmit,
  onCancel,
  submitPublishLabel = "Publish listing",
  submitDraftLabel = "Save as draft"
}) {
  const [product, setProduct] = useState(initialValues?.product ?? CROPS[0]);
  const [grade, setGrade] = useState(initialValues?.grade ?? "");
  const [location, setLocation] = useState(initialValues?.location ?? defaultLocation ?? LOCATIONS[0]);
  const [availableQuantity, setAvailableQuantity] = useState(
    initialValues?.availableQuantity !== undefined ? String(initialValues.availableQuantity) : ""
  );
  const [farmerMinimumQuantity, setFarmerMinimumQuantity] = useState(
    initialValues?.farmerMinimumQuantity !== undefined ? String(initialValues.farmerMinimumQuantity) : ""
  );
  const [askingPriceETB, setAskingPriceETB] = useState(
    initialValues?.askingPriceETB !== undefined ? String(initialValues.askingPriceETB) : ""
  );
  const [description, setDescription] = useState(initialValues?.description ?? "");
  const [errors, setErrors] = useState({});

  const platformMinimum = useMemo(() => getPlatformMinimum(product), [product]);
  const validationPreview = useMemo(
    () =>
      validateListingInput({
        product,
        availableQuantity,
        askingPriceETB,
        farmerMinimumQuantity,
        location
      }),
    [availableQuantity, askingPriceETB, farmerMinimumQuantity, location, product]
  );

  function handleSave(mode) {
    const result = validateListingInput({
      product,
      availableQuantity,
      askingPriceETB,
      farmerMinimumQuantity,
      location
    });

    if (!result.valid) {
      setErrors(result.fieldErrors);
      return;
    }

    setErrors({});
    onSubmit({
      product: product.trim(),
      grade: grade.trim() || "Standard",
      location: location.trim(),
      availableQuantity: Number(availableQuantity),
      farmerMinimumQuantity: Number(farmerMinimumQuantity),
      platformMinimumQuantity: result.platformMinimumQuantity,
      askingPriceETB: Number(askingPriceETB),
      description: description.trim(),
      unit: "Kuntal",
      saveAsDraft: mode === "draft" || !isOnline
    });
  }

  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        handleSave(isOnline ? "publish" : "draft");
      }}
    >
      {!isOnline ? (
        <DisclosureBanner title="Simulated offline mode">
          Publishing is paused while offline. Save as a local draft now — it will not be visible to buyers until published online.
        </DisclosureBanner>
      ) : null}

      <Select
        label="Produce item"
        name="product"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        error={errors.product}
        options={CROPS.map((crop) => ({ value: crop, label: crop }))}
      />

      <Input
        label="Grade / quality"
        name="grade"
        placeholder="e.g. Grade A, Dry bulb, Sorted"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />

      <Select
        label="Location"
        name="location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        error={errors.location}
        options={LOCATIONS.map((loc) => ({ value: loc, label: loc }))}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label={`Available (${UNIT_LABEL})`}
          name="availableQuantity"
          type="number"
          min="1"
          step="1"
          placeholder="e.g. 40"
          value={availableQuantity}
          onChange={(e) => setAvailableQuantity(e.target.value)}
          error={errors.availableQuantity}
        />

        <Input
          label="Min order (Kuntal)"
          name="farmerMinimumQuantity"
          type="number"
          min="1"
          step="1"
          placeholder="e.g. 10"
          value={farmerMinimumQuantity}
          onChange={(e) => setFarmerMinimumQuantity(e.target.value)}
          error={errors.farmerMinimumQuantity}
        />
      </div>

      <div className="rounded-xl bg-farmer-container/60 border border-farmer-border px-3 py-2 text-[12px] text-farmer-text-deep leading-4">
        Platform minimum for <strong>{product}</strong>: <strong>{platformMinimum} {UNIT_LABEL}</strong>.
        {validationPreview.warning ? (
          <span className="block text-status-pending font-medium mt-0.5">{validationPreview.warning}</span>
        ) : null}
      </div>

      <Input
        label="Asking price (ETB / Kuntal)"
        name="askingPriceETB"
        type="number"
        min="1"
        step="50"
        placeholder="e.g. 11400"
        value={askingPriceETB}
        onChange={(e) => setAskingPriceETB(e.target.value)}
        error={errors.askingPriceETB}
      />

      <Textarea
        label="Description & pickup notes"
        name="description"
        rows={3}
        placeholder="Packaging details, harvest date, or collection store information."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <DisclosureBanner title="Local draft rule">
        {DEMO_DISCLOSURES.OFFLINE_DRAFT}
      </DisclosureBanner>

      <div className="grid gap-2.5 pt-1">
        <Button type="submit" variant="primary" fullWidth disabled={!isOnline}>
          <Upload size={17} aria-hidden="true" />
          <span>{submitPublishLabel}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          fullWidth
          onClick={() => handleSave("draft")}
        >
          <Save size={17} aria-hidden="true" />
          <span>{submitDraftLabel}</span>
        </Button>

        {onCancel ? (
          <Button type="button" variant="ghost" fullWidth onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
