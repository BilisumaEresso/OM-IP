import { useCallback, useState } from "react";
import { listingRepository } from "../data/repositories/listing.repository.js";

export function useListings() {
  const [listings, setListings] = useState(() => listingRepository.getAll());

  const refreshListings = useCallback(() => {
    setListings(listingRepository.getAll());
  }, []);

  return { listings, refreshListings };
}
