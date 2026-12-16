# Conceptual Data Model

**DRAFT — conceptual model only, not a MongoDB schema.**

Source: Chapter Three, section 3.3.2, Class Description. Preserve the class names and attributes from the chapter. The class model does not fix database collections, document structure, indexes or REST endpoints.

| Class | Attributes / information specified in Chapter Three | Responsibilities / relationships |
|---|---|---|
| User | userId, fullName, phone, location, role, accountStatus, preferredLanguage | Common authenticated account; registration, login and profile update. A user has one role in the initial scope. |
| Farmer | Farmer-specific identity or profile information; references common User identity. | Creates/manages own ProductListing records; reviews buyer requests; communicates with buyers. One Farmer may own many listings. |
| Buyer | Buyer-specific identity or organization information; references common User identity. | Searches listings, communicates with farmers and submits Order requests. One Buyer may submit many orders. |
| Administrator | Administrator account and authorization information; references common User identity. | Reviews/approves accounts, oversees listings and manages authorized marketplace records. |
| ProductListing | listingId, farmerId, productName, description, availableQuantity, unit, askingPrice, minimumOrderQuantity, location, availabilityStatus, createdAt | Produce offered by one Farmer; may be referenced by multiple Order requests over its lifecycle, subject to availability and quantity validation. |
| Order | orderId, listingId, buyerId, farmerId, requestedQuantity, proposedPrice, agreedPrice, status, createdAt, updatedAt | Buyer request and subsequent response/agreement; retains parties, listing, quantity and status. Does not represent platform payment processing. |
| Message | messageId, senderId, recipientId or conversationId, content, sentAt, readStatus | Farmer–Buyer communication, associated with conversation context and sender/recipient. |
| MarketPriceRecord | recordId, productName, price, priceType, source, marketLocation, recordedAt, unit | Stores market-observed, asking or completed-order price information. Types must not be treated as interchangeable. |
| TransportArrangement | arrangementId, orderId, pickupPoint, destination, plannedDate, notes, arrangementStatus | Details manually agreed by Farmer and Buyer; no driver assignment, route calculation or vehicle tracking in MVP. |
| Notification | notificationId, recipientId, type, message, createdAt, readStatus, relatedRecordId | Informs users of relevant events such as messages, order requests and account decisions where notifications are enabled. |

## Modelling constraints and open points

- Chapter Three describes Farmer, Buyer and Administrator as specializations/references to common User identity. It says the final design should avoid duplicating common account fields; the final diagram should confirm whether roles use subclasses or one User class with a role attribute.
- Do not convert this conceptual model directly into a collection list. Persistence mapping is a later design decision.
- Order status values and transitions are not enumerated in the class description. Define them after reviewing all use cases and requirements.
- A completed-order price must not be inferred from a request or proposed/agreed price alone; establish the evidence/status rule before implementation.
- Preserve price type and available source/date/location/product/unit information; see the provenance reconciliation note in docs/requirements/business-rules.md.
- TransportArrangement stores manual agreement details only.
