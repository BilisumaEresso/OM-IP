import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

export default function ProtectedRoute({ requiredRole }) {
  const { session } = useAuth();
  if (!session) return <Navigate to="/login" replace />;
  if (requiredRole && session.role !== requiredRole) {
    return <Navigate to={session.role === "farmer" ? "/farmer" : "/buyer"} replace />;
  }
  return <Outlet />;
}
