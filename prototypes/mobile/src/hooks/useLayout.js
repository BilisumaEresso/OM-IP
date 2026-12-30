import { useContext } from "react";
import { LayoutContext } from "../app/contexts.js";

/**
 * Accesses mobile layout drawer, header override, and status toast controls.
 */
export function useLayout() {
  return useContext(LayoutContext);
}
