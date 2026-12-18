import { clearStoredValues } from "./storage.js";
import { ALL_STORAGE_KEYS } from "./storageKeys.js";
import { initializeDemoData } from "../data/initializeDemoData.js";

export function resetDemoData() {
  clearStoredValues(ALL_STORAGE_KEYS);
  initializeDemoData();
}
