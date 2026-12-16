# OmishGo Mobile Marketplace Prototype

**Semester deliverable:** Working, mobile-first Progressive Web App (PWA).  
**Actors:** Farmer and Buyer.  
**Status:** Planned — project implementation has not yet started.

This is the current-semester user-facing prototype. It demonstrates the mobile marketplace experience for Farmers and eligible Buyers. It is a separate project from the production React Native/Expo application in the root `mobile/` directory and the production user website in root `web/`.

## Prototype goals

Build a simple but genuinely interactive PWA that the team can install or open on a phone and use to demonstrate the central Farmer and Buyer journeys.

### Farmer demonstration flow

- Select Farmer experience and use a clearly identified demo account/entry flow.
- View a simple Farmer home/dashboard.
- Create, edit and close a produce listing using synthetic data.
- Set available quantity and Farmer minimum quantity.
- Review Buyer inquiries/order requests and respond.
- View relevant message and market-price information where included.

### Buyer demonstration flow

- Select Buyer experience and use a clearly identified demo account/entry flow.
- Browse and search available produce listings.
- Filter by supported listing attributes.
- Open listing details and review quantity/minimum/asking-price context.
- Submit an order request and see its status.
- Communicate with the Farmer through the demonstrated message flow.

## PWA expectations

- Mobile-first responsive layout, especially for lower-end Android widths.
- Web app manifest and service worker for installability and selected static/offline behavior.
- Clear online/offline and local-demo-state indicators.
- Use synthetic local demo data; do not connect to a production database or use real personal information.
- Demonstrate local draft behavior separately from published/demo listings.
- If browser storage is used, document its limits and how demo data can be reset.
- Do not represent simulated messages, notifications, orders or prices as real marketplace activity.

## Required business-rule demonstrations

- Requested quantity must meet both the applicable product/platform minimum and Farmer minimum.
- Requested quantity must not exceed available listing quantity.
- No single universal bulk threshold.
- An order request is not a completed sale.
- Payment is not processed by the prototype or OmishGo.
- Transport is shown as manually arranged by the parties.
- Market-observed, asking and completed-order prices remain clearly separate.
- Price context must not be fabricated; show insufficient-data states where appropriate.

## Suggested project structure

The final implementation structure is a team decision, but keep the prototype self-contained. A typical project may include:

```text
prototypes/mobile/
├── public/              # PWA icons and manifest assets
├── src/
│   ├── app/             # Routes and application shell
│   ├── features/        # Farmer, Buyer, listing, order, message, price
│   ├── data/            # Synthetic demo data and local repositories
│   ├── components/      # Shared UI components
│   └── i18n/            # English, Amharic and Afaan Oromo resources
├── package.json
└── README.md
```

This is a suggested structure, not a requirement to create all directories before implementation.

## Traceability

FR-01–FR-18, NFR-01–NFR-12 and their related UC/BR mappings apply where relevant. Begin with the Farmer/Buyer journeys in UC-01, UC-03, UC-04, UC-05, UC-06 and UC-07.

## Production boundary

Do not put this PWA prototype in root `mobile/` or root `web/`. The production React Native/Expo application and user-facing website are planned for the next semester.

See [Semester Submission Plan](../../docs/project/semester-submission.md).
