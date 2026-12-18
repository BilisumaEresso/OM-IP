import { ACCOUNT_STATUSES, ROLES } from "../../lib/constants.js";
import { getStoredValue, removeStoredValue, setStoredValue } from "../../lib/storage.js";
import { STORAGE_KEYS } from "../../lib/storageKeys.js";
import { userRepository } from "./user.repository.js";

function toSession(user) {
  return {
    userId: user.id,
    role: user.role,
    status: user.status,
    displayName: user.displayName,
    demoHandle: user.demoHandle,
    location: user.location,
    organizationName: user.organizationName ?? "",
    documentLabel: user.documentLabel ?? "",
    reviewNote: user.reviewNote ?? "",
    isDemo: true
  };
}

export const authRepository = {
  getSession() {
    const stored = getStoredValue(STORAGE_KEYS.session, null);
    if (!stored) return null;
    const latest = userRepository.getById(stored.userId);
    if (!latest) return stored;
    const synced = toSession(latest);
    setStoredValue(STORAGE_KEYS.session, synced);
    return synced;
  },

  signInAsRole(role) {
    const user = userRepository
      .getAll()
      .find((item) => item.role === role && item.status === ACCOUNT_STATUSES.APPROVED);
    if (!user) {
      throw new Error("No approved synthetic demo account is available for this role.");
    }
    const session = toSession(user);
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },

  signInByUserId(userId) {
    const user = userRepository.getById(userId);
    if (!user) {
      throw new Error("Selected demo account could not be found.");
    }
    const session = toSession(user);
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },

  signInWithHandle(demoHandle) {
    const normalized = String(demoHandle ?? "").trim().toLowerCase();
    const user = userRepository
      .getAll()
      .find(
        (item) =>
          String(item.demoHandle ?? "").toLowerCase() === normalized ||
          String(item.id ?? "").toLowerCase() === normalized
      );
    if (!user) {
      throw new Error("No synthetic demo account matches that handle. Try one of the seeded demo handles.");
    }
    const session = toSession(user);
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },

  registerAccount({
    fullName,
    demoHandle,
    location,
    role,
    organizationName = "",
    documentLabel = "Optional verification document (Not attached)"
  }) {
    if (role !== ROLES.FARMER && role !== ROLES.BUYER) {
      throw new Error("Only Farmer and Eligible Buyer registration is permitted.");
    }
    const normalizedHandle = String(demoHandle ?? "").trim().toLowerCase();
    const duplicate = userRepository
      .getAll()
      .some((item) => String(item.demoHandle ?? "").toLowerCase() === normalizedHandle);
    if (duplicate) {
      throw new Error("A synthetic demo account with this handle already exists.");
    }

    const created = userRepository.create({
      displayName: String(fullName).trim(),
      role,
      status: ACCOUNT_STATUSES.PENDING,
      location: String(location).trim(),
      organizationName: role === ROLES.BUYER ? String(organizationName).trim() : "",
      demoHandle: String(demoHandle).trim().toUpperCase(),
      documentLabel: String(documentLabel).trim(),
      submittedAt: new Date().toISOString().slice(0, 10),
      hasDemoPasscode: true
    });

    const session = toSession(created);
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },

  refreshSession() {
    const current = getStoredValue(STORAGE_KEYS.session, null);
    if (!current) return null;
    const user = userRepository.getById(current.userId);
    if (!user) return null;
    const session = toSession(user);
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },

  simulateApproval(userId, decision, reviewNote = "") {
    const updated = userRepository.update(userId, {
      status: decision,
      reviewNote: String(reviewNote).trim()
    });
    if (!updated) return null;
    const current = getStoredValue(STORAGE_KEYS.session, null);
    if (current?.userId === userId) {
      const nextSession = toSession(updated);
      setStoredValue(STORAGE_KEYS.session, nextSession);
      return nextSession;
    }
    return toSession(updated);
  },

  updateProfile(userId, { displayName, location, organizationName = "" }) {
    const existing = userRepository.getById(userId);
    if (!existing) throw new Error("Demo user account could not be found.");

    const updated = userRepository.update(userId, {
      displayName: String(displayName).trim(),
      location: String(location).trim(),
      organizationName: existing.role === ROLES.BUYER ? String(organizationName).trim() : ""
    });
    const session = toSession(updated);
    setStoredValue(STORAGE_KEYS.session, session);
    return session;
  },

  signOut() {
    removeStoredValue(STORAGE_KEYS.session);
  }
};
