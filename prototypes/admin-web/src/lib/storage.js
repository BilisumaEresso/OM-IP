const memoryStore = new Map();

export function hasStoredValue(key) {
  try {
    return window.localStorage.getItem(key) !== null;
  } catch {
    return memoryStore.has(key);
  }
}

export function getStoredValue(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return memoryStore.has(key) ? memoryStore.get(key) : fallback;
  }
}

export function setStoredValue(key, value) {
  memoryStore.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Keep the current tab usable when browser storage is blocked. */
  }
  return value;
}

export function removeStoredValue(key) {
  memoryStore.delete(key);
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* Ignore storage restrictions. */
  }
}

export function clearStoredValues(keys) {
  keys.forEach(removeStoredValue);
}
