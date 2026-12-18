import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { ACCOUNT_STATUSES, ROLES } from "../lib/constants.js";

export default function ProtectedRoute({ requiredRole }) {
  const { session } = useAuth();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (session.status !== ACCOUNT_STATUSES.APPROVED) {
    return <Navigate to="/pending-approval" replace />;
  }

  if (requiredRole && session.role !== requiredRole) {
    return <Navigate to={session.role === ROLES.FARMER ? "/farmer" : "/buyer"} replace />;
  }

  return <Outlet />;
}
