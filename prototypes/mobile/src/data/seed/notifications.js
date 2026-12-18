export const notifications = [
  {
    id: "notification-001",
    recipientId: "demo-farmer-01",
    type: "order_request",
    title: "New order request",
    message: "Hanna Girma requested 25 Kuntal of Red Onion (Meki -> Adama Market).",
    createdAt: "2026-12-15T10:15:00Z",
    readStatus: false,
    relatedRecordId: "ORD-1048",
    isDemo: true
  },
  {
    id: "notification-002",
    recipientId: "demo-buyer-02",
    type: "order_update",
    title: "Changes proposed",
    message: "Pickup date proposed as 20 Dec 2026 for White Teff (15 Kuntal).",
    createdAt: "2026-12-15T14:30:00Z",
    readStatus: false,
    relatedRecordId: "ORD-1039",
    isDemo: true
  },
  {
    id: "notification-003",
    recipientId: "demo-farmer-01",
    type: "account_status",
    title: "Account approved",
    message: "Your Farmer account has been approved for marketplace access.",
    createdAt: "2026-12-10T09:00:00Z",
    readStatus: true,
    relatedRecordId: "demo-farmer-01",
    isDemo: true
  }
];
