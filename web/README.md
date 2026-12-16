# Production User Web Application

**Purpose:** Farmer and Buyer user-facing website.  
**Selected stack:** React.  
**Status:** Production workspace reserved for the next semester.

This directory is the production web application for regular OmishGo users. It is distinct from the current-semester mobile PWA prototype in [`prototypes/mobile/`](../prototypes/mobile/README.md), and from the Administrator web workspace in [`admin-web/`](../admin-web/README.md).

## Primary actors

- **Farmer:** manages own produce listings, communicates with buyers and responds to order requests.
- **Buyer:** eligible agricultural bulk purchaser who searches listings, views details, contacts farmers and submits order requests.

## Planned production responsibilities

- User registration, login, profile and account status.
- Farmer dashboard and listing management.
- Buyer marketplace, search, filters and listing details.
- Order request submission, Farmer response and status tracking.
- Messaging and click-to-call fallback where included.
- Market-price information and basic comparison.
- Notifications.
- Manual transport details.
- English, Amharic and Afaan Oromo.

## Constraints

- User workflows only; Administrator functions belong in `admin-web/`.
- Connect to the shared production API in `server/`.
- Server-side authorization and validation are authoritative.
- Enforce both the applicable product/platform minimum and Farmer minimum; do not exceed available quantity.
- Keep order request and completed sale distinct.
- Keep the three price categories separate.
- Do not add integrated payment, Supplier/Driver workflows or live GPS to the initial MVP.
- Apply the mobile-friendly UI and localization rules even though this is the web client.

No production application code or dependency manifest is initialized here yet. Production implementation is planned for the next semester.
