import { useMemo, useState } from "react";
import { Button, DisclosureBanner, EmptyState } from "../../../components/ui/index.js";
import { priceRepository } from "../../../data/repositories/price.repository.js";
import PriceCard from "../components/PriceCard.jsx";
import PriceComparison from "../components/PriceComparison.jsx";
import PriceFilters from "../components/PriceFilters.jsx";

export default function MarketPrices() {
  const prices = useMemo(() => priceRepository.getAll(), []);
  const [selectedCrop, setSelectedCrop] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const crops = useMemo(
    () => [...new Set(prices.map((item) => item.product).filter(Boolean))].sort(),
    [prices]
  );

  const locations = useMemo(
    () => [...new Set(prices.map((item) => item.marketLocation).filter(Boolean))].sort(),
    [prices]
  );

  const filtered = useMemo(() => {
    return [...prices]
      .filter((item) => {
        if (selectedCrop !== "all" && item.product !== selectedCrop) return false;
        if (selectedType !== "all" && item.priceType !== selectedType) return false;
        if (selectedLocation !== "all" && item.marketLocation !== selectedLocation) return false;
        return true;
      })
      .sort((a, b) => String(b.observedOn).localeCompare(String(a.observedOn)));
  }, [prices, selectedCrop, selectedLocation, selectedType]);

  function resetFilters() {
    setSelectedCrop("all");
    setSelectedType("all");
    setSelectedLocation("all");
  }

  return (
    <div className="page-container grid gap-4">
      <div className="grid gap-1">
        <h1 className="m-0 text-[20px] font-bold text-on-surface">Market Prices</h1>
        <p className="m-0 text-[12px] text-on-surface-variant">
          {filtered.length} of {prices.length} synthetic records in ETB / Kuntal (100 kg)
        </p>
      </div>

      <DisclosureBanner title="Distinct price types">
        Market-observed, listing (asking), and completed-order prices are always displayed separately with their source, market, date, and unit.
      </DisclosureBanner>

      <PriceFilters
        crops={crops}
        locations={locations}
        selectedCrop={selectedCrop}
        selectedType={selectedType}
        selectedLocation={selectedLocation}
        onCropChange={setSelectedCrop}
        onTypeChange={setSelectedType}
        onLocationChange={setSelectedLocation}
      />

      {selectedCrop !== "all" ? (
        <PriceComparison
          records={prices}
          product={selectedCrop}
          location={selectedLocation === "all" ? "" : selectedLocation}
        />
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          title="No price records match"
          description="Adjust your crop, price type, or market filter."
          action={
            <Button variant="outline" onClick={resetFilters}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3">
          {filtered.map((record) => (
            <PriceCard key={record.id} record={record} />
          ))}
        </div>
      )}
    </div>
  );
}
