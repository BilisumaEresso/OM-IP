# Project Scope

## Initial MVP scope

| Area | Included capabilities |
|---|---|
| User management | Registration, login, Farmer/Buyer/Administrator roles, account approval and role-based access |
| Listings | Farmers create, view, update and manage produce listings |
| Buyer marketplace | Eligible buyers browse, search, filter and inspect available listings |
| Quantity rules | Farmer-set minimum, product-specific platform minimum and available-quantity validation |
| Communication | Farmer–buyer in-app messaging and click-to-call fallback where included |
| Orders | Order requests, farmer response, proposed/agreed terms and status |
| Notifications | Account, listing, message and order-related notifications supported by the MVP |
| Market information | Market-price observations, listing/asking prices and completed-order price records; basic comparison/suggestions when data are sufficient |
| Transport | Manually recorded/exchanged pickup point, destination, quantity/load and preferred timing |
| Administration | Account review, listing oversight and core marketplace records |
| Language/connectivity | English, Amharic, Afaan Oromo; selected drafts and cached information |

## Later-version or excluded capabilities

- Supplier accounts and agricultural-input supplier workflows.
- Driver accounts, driver assignment, automated dispatch and live GPS tracking.
- Integrated/platform-managed payments.
- Ratings and reviews.
- Full analytics dashboard and predictive forecasting.
- Small-quantity consumer purchases.
- Advanced communication channels outside the agreed MVP.

## Actor boundaries

Only Farmer, Buyer (eligible agricultural bulk buyer) and Administrator are initial system actors. Cooperatives, unions, transport providers and government agricultural development agents are relevant stakeholders in the wider environment, but Chapter Three does not define dedicated MVP accounts or workflows for them.

## Quantity policy

- Farmers specify the minimum quantity they accept for a single order.
- The platform may define product-specific minimum quantities.
- The requested quantity must satisfy the applicable platform/product minimum and farmer-set minimum.
- The requested quantity must not exceed the current available listing quantity.
- No one quantity threshold applies to all products. A full truckload or 30 quintals are examples in Chapter One, not universal requirements.

## Payments and fees

- Farmer and buyer settle product payments directly outside OmishGo.
- The platform does not process, hold, control or guarantee payment.
- Farmers use the platform free of charge.
- Buyers pay a service fee; the amount and collection method are not yet determined.

## Transport

The parties coordinate transport manually using the order details and communication. The platform may retain pickup and destination information. It does not assign drivers, provide automated dispatch or live vehicle tracking in the MVP.

## Market-price information

Distinguish:
1. Market-observed prices collected from identified sources.
2. Farmer listing/asking prices.
3. Prices recorded for successfully completed orders.

Do not merge these types. Retain price context including product, price, price type, source, date, location/market and unit. The source chapters qualify some attributes as available-dependent; see the discrepancy note in business-rules.md. Show comparison/suggestions only when relevant data are sufficient.

## Offline behavior

Selected drafts and cached information may be stored locally. Any server-dependent change must synchronize and be confirmed before it is treated as published or final.

## Geographic and language scope

Meki is a confirmed requirements-gathering engagement location, not a confirmed pilot site. Koka is unconfirmed. Initial MVP language scope (`FR-17`, `NFR-02`) is English, Amharic and Afaan Oromo; **both current-semester prototypes are English-only**, with Amharic and Afaan Oromo localization deferred to next-semester production.

## Open scope decisions

Buyer fee amount and collection; exact buyer-eligibility evidence; product-specific platform minimums; criteria for recording a successfully completed order; availability/freshness rules; exact offline-capable workflows; sources and coverage for market-price records; pilot geography and timing are TBD.
