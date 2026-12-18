import { useEffect, useMemo, useState } from "react";
import { AuthContext, ConnectivityContext } from "./contexts.js";
import { authRepository } from "../data/repositories/auth.repository.js";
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
