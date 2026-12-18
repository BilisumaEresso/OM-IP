import { useMemo, useState } from "react";
import { AuthContext } from "./contexts.js";
import { authRepository } from "../data/repositories/auth.repository.js";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => authRepository.getSession());

  const value = useMemo(
    () => ({
      session,
      signInAsAdmin() {
        const nextSession = authRepository.signInAsAdmin();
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
