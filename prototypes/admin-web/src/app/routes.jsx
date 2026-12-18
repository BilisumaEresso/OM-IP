import { Navigate, Route, Routes } from "react-router";
import AdminLayout from "../components/layout/AdminLayout.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AdminLogin from "../features/auth/pages/AdminLogin.jsx";
import Dashboard from "../features/dashboard/pages/Dashboard.jsx";
import PendingAccounts from "../features/accounts/pages/PendingAccounts.jsx";
import AllAccounts from "../features/accounts/pages/AllAccounts.jsx";
import AccountDetails from "../features/accounts/pages/AccountDetails.jsx";
import AllListings from "../features/listings/pages/AllListings.jsx";
import ListingDetails from "../features/listings/pages/ListingDetails.jsx";
import AllOrders from "../features/orders/pages/AllOrders.jsx";
import OrderDetails from "../features/orders/pages/OrderDetails.jsx";
import PriceRecords from "../features/market-prices/pages/PriceRecords.jsx";
import AddPriceRecord from "../features/market-prices/pages/AddPriceRecord.jsx";
import EditPriceRecord from "../features/market-prices/pages/EditPriceRecord.jsx";
import ActivityLog from "../features/activity/pages/ActivityLog.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/accounts/pending" element={<PendingAccounts />} />
          <Route path="/accounts" element={<AllAccounts />} />
          <Route path="/accounts/:accountId" element={<AccountDetails />} />
          <Route path="/listings" element={<AllListings />} />
          <Route path="/listings/:listingId" element={<ListingDetails />} />
          <Route path="/orders" element={<AllOrders />} />
          <Route path="/orders/:orderId" element={<OrderDetails />} />
          <Route path="/market-prices" element={<PriceRecords />} />
          <Route path="/market-prices/new" element={<AddPriceRecord />} />
          <Route path="/market-prices/:priceId/edit" element={<EditPriceRecord />} />
          <Route path="/activity" element={<ActivityLog />} />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
