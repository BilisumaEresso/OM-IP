import { adminAccount } from "../seed/admin.js";
import { getStoredValue, removeStoredValue, setStoredValue } from "../../lib/storage.js";
import { STORAGE_KEYS } from "../../lib/storageKeys.js";

export const authRepository = {
  getSession() {
    return getStoredValue(STORAGE_KEYS.session, null);
  },
  signInAsAdmin() {
    const session = {
      userId: adminAccount.id,
      role: adminAccount.role,
      displayName: adminAccount.displayName,
      demoHandle: adminAccount.demoHandle,
      isDemo: true
    };
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },
  signOut() {
    removeStoredValue(STORAGE_KEYS.session);
  }
};
