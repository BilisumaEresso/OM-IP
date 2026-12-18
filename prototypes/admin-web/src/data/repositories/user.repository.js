import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { createLocalRepository } from "./local.repository.js";

export const userRepository = createLocalRepository(STORAGE_KEYS.users);
