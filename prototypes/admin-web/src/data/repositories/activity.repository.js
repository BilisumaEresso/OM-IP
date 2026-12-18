import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { createLocalRepository } from "./local.repository.js";

export const activityRepository = createLocalRepository(STORAGE_KEYS.activities);
