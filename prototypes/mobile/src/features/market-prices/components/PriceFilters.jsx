import { FilterChipBar, Select } from "../../../components/ui/index.js";
import { PRICE_TYPES, PRICE_TYPE_LABELS } from "../../../lib/constants.js";

/**
 * Filter controls for Market Prices: crop chip bar, price type dropdown, and location dropdown.
 */
export default function PriceFilters({
  crops = [],
  locations = [],
  selectedCrop = "all",
  selectedType = "all",
  selectedLocation = "all",
  onCropChange,
  onTypeChange,
  onLocationChange
}) {
  const cropOptions = [
    { value: "all", label: "All crops" },
    ...crops.map((crop) => ({ value: crop, label: crop }))
  ];

  const typeOptions = [
    { value: "all", label: "All price types" },
    ...Object.values(PRICE_TYPES).map((type) => ({
      value: type,
      label: PRICE_TYPE_LABELS[type]
    }))
  ];

  const locationOptions = [
    { value: "all", label: "All markets" },
    ...locations.map((loc) => ({ value: loc, label: loc }))
  ];

  return (
    <div className="grid gap-3">
      <FilterChipBar
        options={cropOptions}
        value={selectedCrop}
        onChange={onCropChange}
        ariaLabel="Filter prices by crop"
      />
      <div className="grid grid-cols-2 gap-2.5">
        <Select
          label="Price type"
          name="priceTypeFilter"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
          options={typeOptions}
        />
        <Select
          label="Market / location"
          name="marketLocationFilter"
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          options={locationOptions}
        />
      </div>
    </div>
  );
}
