import { users } from "./seed/users.js";
import { listings } from "./seed/listings.js";
import { orders } from "./seed/orders.js";
import { messages } from "./seed/messages.js";
import { prices } from "./seed/prices.js";
import { notifications } from "./seed/notifications.js";
import { hasStoredValue, setStoredValue } from "../lib/storage.js";
import { STORAGE_KEYS } from "../lib/storageKeys.js";

const entries = [
  [STORAGE_KEYS.users, users],
  [STORAGE_KEYS.listings, listings],
  [STORAGE_KEYS.orders, orders],
  [STORAGE_KEYS.messages, messages],
  [STORAGE_KEYS.prices, prices],
  [STORAGE_KEYS.notifications, notifications]
];

export function initializeDemoData() {
  if (typeof window === "undefined") return;
  for (const [key, records] of entries) {
    if (!hasStoredValue(key)) setStoredValue(key, records);
  }
}
