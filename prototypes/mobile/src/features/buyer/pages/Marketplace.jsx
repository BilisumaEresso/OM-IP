import { useMemo, useState } from "react";
import { Button, EmptyState, SearchBar } from "../../../components/ui/index.js";
import { useListings } from "../../../hooks/useListings.js";
import ListingCard from "../components/ListingCard.jsx";
import ProductFilters from "../components/ProductFilters.jsx";

export default function Marketplace() {
  const { listings } = useListings();
  const [query, setQuery] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  // Only published, non-draft available listings are visible to buyers.
  const published = useMemo(
    () => listings.filter((item) => item.status === "available" && !item.isLocalDraft),
    [listings]
  );

  const crops = useMemo(
    () => [...new Set(published.map((item) => item.product).filter(Boolean))].sort(),
    [published]
  );

  const locations = useMemo(
    () => [...new Set(published.map((item) => item.location).filter(Boolean))].sort(),
    [published]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = published.filter((item) => {
      if (selectedCrop !== "all" && item.product !== selectedCrop) return false;
      if (selectedLocation !== "all" && item.location !== selectedLocation) return false;
      if (!q) return true;
      return (
        String(item.product || "").toLowerCase().includes(q) ||
        String(item.location || "").toLowerCase().includes(q) ||
        String(item.farmerName || "").toLowerCase().includes(q) ||
        String(item.grade || "").toLowerCase().includes(q)
      );
    });

    if (sortBy === "price_asc") {
      return [...list].sort((a, b) => Number(a.askingPriceETB) - Number(b.askingPriceETB));
    }
    if (sortBy === "price_desc") {
      return [...list].sort((a, b) => Number(b.askingPriceETB) - Number(a.askingPriceETB));
    }
    if (sortBy === "qty_desc") {
      return [...list].sort((a, b) => Number(b.availableQuantity) - Number(a.availableQuantity));
    }
    return [...list].sort((a, b) =>
      String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt))
    );
  }, [published, query, selectedCrop, selectedLocation, sortBy]);

  function resetFilters() {
    setQuery("");
    setSelectedCrop("all");
    setSelectedLocation("all");
    setSortBy("recent");
  }

  return (
    <div className="page-container grid gap-4">
      <div className="grid gap-1">
        <h1 className="m-0 text-[20px] font-bold text-on-surface">Marketplace</h1>
        <p className="m-0 text-[12px] text-on-surface-variant">
          {filtered.length} of {published.length} available bulk listings (local drafts excluded)
        </p>
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        onClear={() => setQuery("")}
        placeholder="Search crop, farmer, grade, or location..."
      />

      <ProductFilters
        crops={crops}
        locations={locations}
        selectedCrop={selectedCrop}
        selectedLocation={selectedLocation}
        sortBy={sortBy}
        onCropChange={setSelectedCrop}
        onLocationChange={setSelectedLocation}
        onSortChange={setSortBy}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No listings match your filters"
          description="Try another crop, location, or search keyword."
          action={
            <Button variant="outline" onClick={resetFilters}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3">
          {filtered.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}
