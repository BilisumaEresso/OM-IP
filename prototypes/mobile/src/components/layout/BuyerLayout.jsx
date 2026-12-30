import AppShell from "./AppShell.jsx";
import { ROLES } from "../../lib/constants.js";

export default function BuyerLayout() {
  return <AppShell role={ROLES.BUYER} />;
}
