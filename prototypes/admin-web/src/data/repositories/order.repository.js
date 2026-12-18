import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { createLocalRepository } from "./local.repository.js";

export const orderRepository = createLocalRepository(STORAGE_KEYS.orders);
