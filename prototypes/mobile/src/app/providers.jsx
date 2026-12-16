import { createContext, useMemo, useState } from "react";
import { authRepository } from "../data/repositories/auth.repository.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => authRepository.getSession());
  const value = useMemo(() => ({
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
  }), [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
