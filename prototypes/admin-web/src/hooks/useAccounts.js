import { useCallback, useState } from "react";
import { userRepository } from "../data/repositories/user.repository.js";

export function useAccounts() {
  const [accounts, setAccounts] = useState(() => userRepository.getAll());

  const refreshAccounts = useCallback(() => {
    setAccounts(userRepository.getAll());
  }, []);

  return { accounts, refreshAccounts };
}
