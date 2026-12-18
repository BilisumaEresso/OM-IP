import { useEffect, useMemo, useState } from "react";
import { AuthContext, ConnectivityContext } from "./contexts.js";
import { authRepository } from "../data/repositories/auth.repository.js";
import { resetDemoData } from "../lib/resetDemoData.js";
import { getStoredValue, setStoredValue } from "../lib/storage.js";
import { STORAGE_KEYS } from "../lib/storageKeys.js";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => authRepository.getSession());

  const value = useMemo(
    () => ({
      session,
      signInAsRole(role) {
        const nextSession = authRepository.signInAsRole(role);
        setSession(nextSession);
        return nextSession;
      },
      signInByUserId(userId) {
        const nextSession = authRepository.signInByUserId(userId);
        setSession(nextSession);
        return nextSession;
      },
      signInWithHandle(demoHandle) {
        const nextSession = authRepository.signInWithHandle(demoHandle);
        setSession(nextSession);
        return nextSession;
      },
      registerAccount(payload) {
        const nextSession = authRepository.registerAccount(payload);
        setSession(nextSession);
        return nextSession;
      },
      refreshSession() {
        const nextSession = authRepository.refreshSession();
        setSession(nextSession);
        return nextSession;
      },
      simulateApproval(userId, decision, reviewNote = "") {
        const nextSession = authRepository.simulateApproval(userId, decision, reviewNote);
        if (nextSession && session?.userId === userId) {
          setSession(nextSession);
        }
        return nextSession;
      },
      updateProfile(userId, updates) {
        const nextSession = authRepository.updateProfile(userId, updates);
        setSession(nextSession);
        return nextSession;
      },
      resetAllDemoData() {
        resetDemoData();
        setSession(null);
      },
      signOut() {
        authRepository.signOut();
        setSession(null);
      }
    }),
    [session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function ConnectivityProvider({ children }) {
  const [simulatedOffline, setSimulatedOffline] = useState(() =>
    Boolean(getStoredValue(STORAGE_KEYS.connectivity, false))
  );
  const [browserOnline, setBrowserOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine
  );

  useEffect(() => {
    const goOnline = () => setBrowserOnline(true);
    const goOffline = () => setBrowserOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  const value = useMemo(() => {
    const isOnline = browserOnline && !simulatedOffline;
    return {
      isOnline,
      simulatedOffline,
      setSimulatedOffline(next) {
        const flag = Boolean(next);
        setSimulatedOffline(flag);
        setStoredValue(STORAGE_KEYS.connectivity, flag);
      }
    };
  }, [browserOnline, simulatedOffline]);

  return <ConnectivityContext.Provider value={value}>{children}</ConnectivityContext.Provider>;
}
