# OmishGo User Web PWA

**Purpose:** Farmer and Buyer marketplace.  
**Semester deliverable:** Working, responsive Progressive Web App (PWA).  
**Frontend:** React.  
**Backend:** Shared Node.js/Express REST API in `server/`.

This directory is for the **user-facing OmishGo website**, not the administrator dashboard.

## User roles

- **Farmer:** creates and manages produce listings, sets a minimum quantity, communicates with buyers and responds to order requests.
- **Buyer:** an eligible bulk agricultural purchaser who browses, searches and filters listings, views details, contacts farmers and submits order requests.

Administrator workflows belong in [`admin-web/`](../admin-web/README.md).

## Planned working workflows

1. Registration, login, profile and account-status feedback.
2. Farmer dashboard and create/view/update/close produce listing.
3. Buyer marketplace, search, filters and listing details.
4. Order request with platform minimum, farmer minimum and availability validation.
5. Farmer review and response to order requests; order status and agreed details.
6. Farmer–Buyer messaging and click-to-call fallback where included.
7. Market-price information with distinct observed, asking and completed-order categories.
8. Relevant notifications.
9. Manual transport information shared between the parties.
10. English, Amharic and Afaan Oromo interface support.

The semester build should implement a coherent, demonstrable subset of these approved workflows. Final priorities are to be agreed against the source requirements and project schedule; do not silently drop a required ID.

## PWA expectations

- Responsive/mobile-first layout for lower-end Android phones and desktop browsers.
- Web app manifest and service worker for PWA installation and the approved offline behavior.
- HTTPS in deployed environments.
- Selected drafts and cached data may be available offline. Browser storage choice and synchronization strategy are TBD until implementation design.
- A locally saved listing draft must remain a draft until the server confirms publication.
- Server-side authorization and validation are authoritative; never rely on hidden buttons or client-only role checks.

## Non-negotiable business constraints

- Order quantity must meet both the applicable product/platform minimum and farmer minimum, and must not exceed current availability.
- There is no universal bulk threshold.
- An order request is not a completed sale.
- Payment is arranged directly between Farmer and Buyer; OmishGo does not process, hold or guarantee payment.
- Transport is arranged manually by the parties. No Driver account, assignment or live tracking is part of the MVP.
- Keep market-observed prices, farmer asking/listing prices and completed-order prices distinct.
- Preserve available price context: product, price type, source, date, location/market and unit. Do not fabricate missing information.
- Farmers use the platform free; buyer service-fee amount and collection method remain TBD.

## UI requirements

- Farmer visual direction: forest green.
- Buyer visual direction: trust blue.
- Shared navigation: dark navy floating pill tab bar.
- Large touch targets, limited text, meaningful icons and clear numeric presentation.
- Currency: `amount ETB`.
- Long Amharic and Afaan Oromo labels must wrap without clipping.
- Translations require competent-speaker review.

## Development status

No frontend source code, package manifest, PWA manifest, service worker or API integration has been initialized in this directory yet. This README describes the intended working product, not completed functionality.

See [Semester Submission Plan](../docs/project/semester-submission.md), [functional requirements](../docs/requirements/functional.md), [use cases](../docs/requirements/use-cases.md) and [UI guidelines](../docs/design/ui-guidelines.md).
