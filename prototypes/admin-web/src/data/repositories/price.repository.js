import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { createLocalRepository } from "./local.repository.js";

export const priceRepository = createLocalRepository(STORAGE_KEYS.prices);
