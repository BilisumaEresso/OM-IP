import { getStoredValue, setStoredValue, removeStoredValue } from "../../lib/storage.js";
import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { userRepository } from "./user.repository.js";

export const authRepository = {
  getSession() { return getStoredValue(STORAGE_KEYS.session, null); },
  signInAsRole(role) {
    const user = userRepository.getAll().find((item) => item.role === role && item.status === "approved");
    if (!user) throw new Error("No seeded demo account is available for this role.");
    const session = { userId: user.id, role: user.role, displayName: user.displayName, isDemo: true };
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },
  signOut() { removeStoredValue(STORAGE_KEYS.session); }
};
