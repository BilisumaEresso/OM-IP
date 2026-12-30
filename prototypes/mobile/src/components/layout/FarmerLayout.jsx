import AppShell from "./AppShell.jsx";
import { ROLES } from "../../lib/constants.js";

export default function FarmerLayout() {
  return <AppShell role={ROLES.FARMER} />;
}
