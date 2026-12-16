import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { createLocalRepository } from "./local.repository.js";
export const notificationRepository = createLocalRepository(STORAGE_KEYS.notifications);
