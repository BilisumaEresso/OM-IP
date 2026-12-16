import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { createLocalRepository } from "./local.repository.js";
export const messageRepository = createLocalRepository(STORAGE_KEYS.messages);
