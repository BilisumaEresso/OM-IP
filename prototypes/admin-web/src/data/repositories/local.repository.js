import { getStoredValue, setStoredValue } from "../../lib/storage.js";

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `demo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function createLocalRepository(storageKey) {
  return {
    getAll() {
      return getStoredValue(storageKey, []);
    },
    getById(id) {
      return this.getAll().find((record) => record.id === id) ?? null;
    },
    create(data) {
      const record = {
        ...data,
        id: data.id ?? createId(),
        isDemo: true,
        createdAt: data.createdAt ?? new Date().toISOString()
      };
      setStoredValue(storageKey, [record, ...this.getAll()]);
      return record;
    },
    update(id, changes) {
      let updated = null;
      const records = this.getAll().map((record) => {
        if (record.id !== id) return record;
        updated = { ...record, ...changes, id };
        return updated;
      });
      if (updated) {
        setStoredValue(storageKey, records);
      }
      return updated;
    },
    remove(id) {
      const current = this.getAll();
      const next = current.filter((record) => record.id !== id);
      setStoredValue(storageKey, next);
      return next.length !== current.length;
    }
  };
}
