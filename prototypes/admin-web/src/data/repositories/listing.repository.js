import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { createLocalRepository } from "./local.repository.js";

export const listingRepository = createLocalRepository(STORAGE_KEYS.listings);
