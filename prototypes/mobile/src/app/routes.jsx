import { Navigate, Route, Routes } from "react-router";
import Welcome from "../features/auth/pages/Welcome.jsx";
import RoleSelect from "../features/auth/pages/RoleSelect.jsx";
import Register from "../features/auth/pages/Register.jsx";
import Login from "../features/auth/pages/Login.jsx";
import PendingApprovalStatus from "../features/auth/pages/PendingApprovalStatus.jsx";
import Help from "../features/auth/pages/Help.jsx";
import FarmerLayout from "../components/layout/FarmerLayout.jsx";
import BuyerLayout from "../components/layout/BuyerLayout.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import FarmerDashboard from "../features/farmer/pages/FarmerDashboard.jsx";
import MyListings from "../features/farmer/pages/MyListings.jsx";
import CreateListing from "../features/farmer/pages/CreateListing.jsx";
import EditListing from "../features/farmer/pages/EditListing.jsx";
import FarmerProfile from "../features/farmer/pages/FarmerProfile.jsx";
import BuyerDashboard from "../features/buyer/pages/BuyerDashboard.jsx";
import Marketplace from "../features/buyer/pages/Marketplace.jsx";
import ListingDetails from "../features/buyer/pages/ListingDetails.jsx";
import BuyerProfile from "../features/buyer/pages/BuyerProfile.jsx";
import FarmerOrders from "../features/orders/pages/FarmerOrders.jsx";
import BuyerOrders from "../features/orders/pages/BuyerOrders.jsx";
import OrderDetails from "../features/orders/pages/OrderDetails.jsx";
import Conversations from "../features/messages/pages/Conversations.jsx";
import ConversationDetails from "../features/messages/pages/ConversationDetails.jsx";
import MarketPrices from "../features/market-prices/pages/MarketPrices.jsx";
import Notifications from "../features/notifications/pages/Notifications.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/role-select" element={<RoleSelect />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/pending-approval" element={<PendingApprovalStatus />} />
      <Route path="/help" element={<Help />} />

      <Route element={<ProtectedRoute requiredRole="farmer" />}>
        <Route path="/farmer" element={<FarmerLayout />}>
          <Route index element={<FarmerDashboard />} />
          <Route path="listings" element={<MyListings />} />
          <Route path="drafts" element={<MyListings />} />
          <Route path="listings/new" element={<CreateListing />} />
          <Route path="listings/:listingId/edit" element={<EditListing />} />
          <Route path="orders" element={<FarmerOrders />} />
          <Route path="orders/:orderId" element={<OrderDetails />} />
          <Route path="messages" element={<Conversations />} />
          <Route path="messages/:conversationId" element={<ConversationDetails />} />
          <Route path="market-prices" element={<MarketPrices />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<FarmerProfile />} />
          <Route path="help" element={<Help embedded />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute requiredRole="buyer" />}>
        <Route path="/buyer" element={<BuyerLayout />}>
          <Route index element={<BuyerDashboard />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="listings/:listingId" element={<ListingDetails />} />
          <Route path="orders" element={<BuyerOrders />} />
          <Route path="orders/:orderId" element={<OrderDetails />} />
          <Route path="messages" element={<Conversations />} />
          <Route path="messages/:conversationId" element={<ConversationDetails />} />
          <Route path="market-prices" element={<MarketPrices />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<BuyerProfile />} />
          <Route path="help" element={<Help embedded />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
