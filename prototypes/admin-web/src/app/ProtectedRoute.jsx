import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { ROLES } from "../lib/constants.js";

export default function ProtectedRoute() {
  const { session } = useAuth();
  if (!session || session.role !== ROLES.ADMIN) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
