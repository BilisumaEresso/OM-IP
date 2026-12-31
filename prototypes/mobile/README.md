# OmishGo Mobile Marketplace Prototype

- **Semester deliverable:** Mobile-first installable Progressive Web App (PWA) — **English-only**.
- **Actors:** Farmer and Eligible Buyer.
- **Status:** `M1` Foundation, `M2` English-only auth/onboarding, Stitch-aligned layout shell & UI component library, `M3` Farmer workflows (Dashboard, Listings CRUD & Drafts, Order Requests & Responses), `M4` Buyer workflows (Home, Marketplace search/filter, ListingDetails & quantity-validated Order Request, My Orders), and shared **Market Prices** (with distinct price types & comparison), **Messaging**, and **Notifications** are implemented and verified with automated Vitest tests (13 test files, 51 tests). Physical Android browser install verification remains a manual pre-demo check.

This is a separate React + Vite project for the current-semester demonstration. It is not the production React Native/Expo application in root `mobile/`, nor the production user website in root `web/`.

## Language scope

- This semester prototype uses **English exclusively**.
- Language switching, language-selection screens, and Amharic / Afaan Oromo translation files (`FR-17`, `NFR-02`) are explicitly deferred to next-semester production development.
- Copy and domain constants are structured cleanly so localization can be introduced later without restructuring.

## Local-only architecture

- React 19 + Vite 8 + Tailwind CSS v4 + React Router + Lucide icons + Vitest.
- Synthetic JavaScript seed data (`src/data/seed/`).
- Local repositories and browser `localStorage` (`omishgo.prototype.mobile.v1.*`).
- No backend server, database, API client, external authentication provider, or payment integration.
- Mobile and Admin prototypes have separate browser storage and do not synchronize.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Verify linting, tests, and production PWA build:

```bash
npm run lint
npm test
npm run build
npm run preview
```

Open the Vite preview URL in a supported mobile browser to verify PWA installability (`manifest.webmanifest` with 192×192 and 512×512 PNG icons plus static shell caching via Workbox; no private user data is stored in service-worker caches).

## Demo rules

- All people, listings, order requests, messages, and prices are synthetic.
- Agricultural quantity uses **Kuntal (100 kg)** and currency displays as **`amount ETB`** (e.g., `11,400 ETB`).
- Navigation uses Stitch's mobile layout (`#1B5E20` Farmer / `#1565C0` Buyer rounded header, slide-over sidebar drawer, and white docked 5-tab bottom navigation with centered circular Home button), with out-of-scope Stitch screens/metrics excluded per `AGENTS.md`.
- An order request is not a completed sale (`BR-09`).
- Payment is arranged directly outside OmishGo (`BR-11`), and transport is manually coordinated (`BR-12`).
- Market-observed, listing (asking), and completed-order prices remain distinct (`BR-13`).
- `resetDemoData()` restores starting synthetic records.

## Production boundary

Do not move this source into root `mobile/` or `web/`. The planned production mobile app remains React Native + Expo.
