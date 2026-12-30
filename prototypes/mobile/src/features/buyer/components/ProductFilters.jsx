import { FilterChipBar, Select } from "../../../components/ui/index.js";

/**
 * Buyer marketplace filter controls: crop chip bar + location dropdown + sort order.
 */
export default function ProductFilters({
  crops = [],
  locations = [],
  selectedCrop = "all",
  selectedLocation = "all",
  sortBy = "recent",
  onCropChange,
  onLocationChange,
  onSortChange
}) {
  const cropItems = [
    { value: "all", label: "All crops" },
    ...crops.map((crop) => ({ value: crop, label: crop }))
  ];

  const locationOptions = [
    { value: "all", label: "All locations" },
    ...locations.map((loc) => ({ value: loc, label: loc }))
  ];

  const sortOptions = [
    { value: "recent", label: "Newest updated" },
    { value: "price_asc", label: "Price: low to high" },
    { value: "price_desc", label: "Price: high to low" },
    { value: "qty_desc", label: "Largest stock" }
  ];

  return (
    <div className="grid gap-3">
      <FilterChipBar
        options={cropItems}
        value={selectedCrop}
        onChange={onCropChange}
        ariaLabel="Filter listings by crop"
      />
      <div className="grid grid-cols-2 gap-2.5">
        <Select
          label="Location"
          name="locationFilter"
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          options={locationOptions}
        />
        <Select
          label="Sort by"
          name="sortFilter"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          options={sortOptions}
        />
      </div>
    </div>
  );
}
