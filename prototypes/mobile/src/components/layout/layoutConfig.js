import {
  Bell,
  ClipboardList,
  FileEdit,
  HelpCircle,
  Home,
  MessageSquare,
  Package,
  PlusCircle,
  Search,
  TrendingUp,
  User
} from "lucide-react";
import { ROLES } from "../../lib/constants.js";

export const BOTTOM_NAV_ITEMS = {
  [ROLES.FARMER]: [
    { to: "/farmer/listings", label: "Listings", Icon: Package },
    { to: "/farmer/orders", label: "Orders", Icon: ClipboardList },
    { to: "/farmer", label: "Home", Icon: Home, end: true, isCenter: true },
    { to: "/farmer/messages", label: "Messages", Icon: MessageSquare },
    { to: "/farmer/profile", label: "Profile", Icon: User }
  ],
  [ROLES.BUYER]: [
    { to: "/buyer/marketplace", label: "Browse", Icon: Search },
    { to: "/buyer/orders", label: "Orders", Icon: ClipboardList },
    { to: "/buyer", label: "Home", Icon: Home, end: true, isCenter: true },
    { to: "/buyer/messages", label: "Messages", Icon: MessageSquare },
    { to: "/buyer/profile", label: "Profile", Icon: User }
  ]
};

export const DRAWER_WORKSPACE_ITEMS = {
  [ROLES.FARMER]: [
    { to: "/farmer", label: "Farmer Dashboard", Icon: Home, end: true },
    { to: "/farmer/listings", label: "My Listings", Icon: Package, end: true },
    { to: "/farmer/listings/new", label: "Create Listing", Icon: PlusCircle },
    { to: "/farmer/drafts", label: "Offline Drafts", Icon: FileEdit },
    { to: "/farmer/orders", label: "Order Requests", Icon: ClipboardList },
    { to: "/farmer/market-prices", label: "Market Prices", Icon: TrendingUp }
  ],
  [ROLES.BUYER]: [
    { to: "/buyer", label: "Buyer Home", Icon: Home, end: true },
    { to: "/buyer/marketplace", label: "Browse Marketplace", Icon: Search },
    { to: "/buyer/orders", label: "My Orders", Icon: ClipboardList },
    { to: "/buyer/market-prices", label: "Market Prices", Icon: TrendingUp }
  ]
};

export function getDrawerAccountItems(role) {
  const basePath = role === ROLES.BUYER ? "/buyer" : "/farmer";
  return [
    { to: `${basePath}/messages`, label: "Messages", Icon: MessageSquare },
    { to: `${basePath}/notifications`, label: "Notifications", Icon: Bell, showUnread: true },
    { to: `${basePath}/profile`, label: "Profile & Settings", Icon: User },
    { to: `${basePath}/help`, label: "Help & FAQ", Icon: HelpCircle }
  ];
}

const FARMER_ROUTE_META = [
  { match: /^\/farmer\/?$/, title: "Farmer Dashboard", isRootTab: true },
  { match: /^\/farmer\/listings\/new\/?$/, title: "Create Listing", isRootTab: false, backTo: "/farmer/listings", backLabel: "Back to My Listings" },
  { match: /^\/farmer\/listings\/[^/]+\/edit\/?$/, title: "Edit Listing", isRootTab: false, backTo: "/farmer/listings", backLabel: "Back to My Listings" },
  { match: /^\/farmer\/listings\/?$/, title: "My Listings", isRootTab: true },
  { match: /^\/farmer\/drafts\/?$/, title: "Offline Drafts", isRootTab: false, backTo: "/farmer/listings", backLabel: "Back to My Listings" },
  { match: /^\/farmer\/orders\/[^/]+\/?$/, title: "Order Details", isRootTab: false, backTo: "/farmer/orders", backLabel: "Back to Orders" },
  { match: /^\/farmer\/orders\/?$/, title: "Order Requests", isRootTab: true },
  { match: /^\/farmer\/messages\/[^/]+\/?$/, title: "Conversation", isRootTab: false, backTo: "/farmer/messages", backLabel: "Back to Messages" },
  { match: /^\/farmer\/messages\/?$/, title: "Messages", isRootTab: true },
  { match: /^\/farmer\/market-prices\/?$/, title: "Market Prices", isRootTab: false, backTo: "/farmer", backLabel: "Back to Dashboard" },
  { match: /^\/farmer\/notifications\/?$/, title: "Notifications", isRootTab: false, backTo: "/farmer", backLabel: "Back to Dashboard" },
  { match: /^\/farmer\/profile\/?$/, title: "Profile & Settings", isRootTab: true },
  { match: /^\/farmer\/help\/?$/, title: "Help & FAQ", isRootTab: false, backTo: "/farmer/profile", backLabel: "Back to Profile" }
];

const BUYER_ROUTE_META = [
  { match: /^\/buyer\/?$/, title: "Find Produce", isRootTab: true },
  { match: /^\/buyer\/marketplace\/?$/, title: "Browse Produce", isRootTab: true },
  { match: /^\/buyer\/listings\/[^/]+\/?$/, title: "Listing Details", isRootTab: false, backTo: "/buyer/marketplace", backLabel: "Back to Marketplace" },
  { match: /^\/buyer\/orders\/[^/]+\/?$/, title: "Order Details", isRootTab: false, backTo: "/buyer/orders", backLabel: "Back to Orders" },
  { match: /^\/buyer\/orders\/?$/, title: "My Orders", isRootTab: true },
  { match: /^\/buyer\/messages\/[^/]+\/?$/, title: "Conversation", isRootTab: false, backTo: "/buyer/messages", backLabel: "Back to Messages" },
  { match: /^\/buyer\/messages\/?$/, title: "Messages", isRootTab: true },
  { match: /^\/buyer\/market-prices\/?$/, title: "Market Prices", isRootTab: false, backTo: "/buyer", backLabel: "Back to Buyer Home" },
  { match: /^\/buyer\/notifications\/?$/, title: "Notifications", isRootTab: false, backTo: "/buyer", backLabel: "Back to Buyer Home" },
  { match: /^\/buyer\/profile\/?$/, title: "Profile & Settings", isRootTab: true },
  { match: /^\/buyer\/help\/?$/, title: "Help & FAQ", isRootTab: false, backTo: "/buyer/profile", backLabel: "Back to Profile" }
];

/**
 * Resolves sticky Stitch header metadata for the active Farmer or Buyer route.
 */
export function getRouteHeaderMeta(pathname, role) {
  const routes = role === ROLES.BUYER ? BUYER_ROUTE_META : FARMER_ROUTE_META;
  const matched = routes.find((item) => item.match.test(pathname));
  if (matched) return matched;
  return {
    title: "OmishGo",
    isRootTab: true
  };
}
