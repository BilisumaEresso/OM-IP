import { createContext } from "react";

export const AuthContext = createContext(null);
export const ConnectivityContext = createContext(null);
export const LayoutContext = createContext({
  headerOverride: null,
  setHeaderOverride: () => {},
  openDrawer: () => {},
  closeDrawer: () => {},
  showToast: () => {}
});
