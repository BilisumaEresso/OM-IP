# OmishGo Mobile Marketplace Prototype

**Semester deliverable:** Mobile-first installable Progressive Web App (PWA).  
**Actors:** Farmer and Buyer.  
**Status:** Frontend scaffold created; workflows will be implemented incrementally.

This is a separate React + Vite project for the current-semester demonstration. It is not the production React Native/Expo application in root mobile/, nor the production user website in root web/.

## Local-only architecture

- React UI and client-side business logic.
- Synthetic JavaScript seed data.
- Local repositories and browser localStorage.
- No server, database, API client, external authentication provider or network data dependency.
- Demo sign-in selects a seeded Farmer or Buyer persona. It is not a security boundary.
- Seed data is initialized only once; reloads preserve local changes.
- Mobile and Admin prototypes have separate storage and do not synchronize.

## Included scaffold

Vite + React entry point, role-specific route/layout boundaries, shared mobile UI, feature folders, seed data, local repositories, hooks, English/Amharic/Afaan Oromo resource files, PWA manifest generation and service-worker registration.

Initial translation resources are scaffolding and require competent-speaker review.

## Run locally

Requires Node.js 22.12 or newer.

    npm install
    npm run dev

Build and preview:

    npm run build
    npm run preview

Open the Vite URL in a mobile browser. Check installability and offline app-shell behavior on the target browser after its first successful load.

## Demo rules

- All people, listings, order requests, messages and prices are synthetic.
- Quantity uses Kuntal.
- An order request is not a completed sale.
- The prototype does not process payment or assign transport.
- Asking prices and market-observed prices remain distinct.
- Storage belongs to this browser and origin; it is not shared with the Admin prototype or another device.
- resetDemoData() restores the starting data.

## Production boundary

Do not move this source into root mobile/ or web/. The planned production mobile app remains React Native + Expo.
