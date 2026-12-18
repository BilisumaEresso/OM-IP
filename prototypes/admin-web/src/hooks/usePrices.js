import { useCallback, useState } from "react";
import { priceRepository } from "../data/repositories/price.repository.js";

export function usePrices() {
  const [prices, setPrices] = useState(() => priceRepository.getAll());

  const refreshPrices = useCallback(() => {
    setPrices(priceRepository.getAll());
  }, []);

  return { prices, refreshPrices };
}
