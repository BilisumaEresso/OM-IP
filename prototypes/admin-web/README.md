# OmishGo Administrator Prototype

- **Semester deliverable:** Working responsive browser-based web prototype — **English-only**.
- **Actor:** Administrator.
- **Status:** Foundation milestone (`M1`) implemented — tooling, design tokens, reusable UI primitives, responsive Admin shell, pure domain validators, aligned synthetic seed data, and unit/UI tests. Full oversight and CRUD workflows are scheduled for Milestone `M5`.

This is the current-semester administrator demonstration project. It is separate from the production Administrator application in the root `admin-web/` directory.

## Language scope

- This semester prototype uses **English exclusively**.
- Amharic and Afaan Oromo localization (`FR-17`, `NFR-02`) are deferred to next-semester production development.

## Stack & local-only architecture

- React 19 + Vite 8 + Tailwind CSS v4 + React Router + Lucide icons + Vitest.
- Synthetic JavaScript seed data (`src/data/seed/`) aligned with `prototypes/mobile/`.
- Local repositories and browser `localStorage` (`omishgo.prototype.admin.v1.*`).
- No backend server, database, API client, or real authentication.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Verify linting, tests, and production build:

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Required business-rule demonstrations

- Only the Administrator demo role enters the admin workspace (`BR-15`).
- Order requests remain distinct from completed sales (`BR-09`, read-only oversight).
- Market-observed, listing (asking), and completed-order prices remain distinct (`BR-13`, `FR-13`), displayed as `amount ETB / Kuntal`.
- Account rejection requires a review note (`FR-03`, `UC-02`).
- The prototype does not process payments or assign drivers (`BR-11`, `BR-12`).
- Supplier and Driver administration, live GPS, integrated payments, and full analytics/forecasting remain excluded.

## Production boundary

Do not put this prototype source in root `admin-web/`. The production administrator application is planned for next semester.

See [Semester Submission Plan](../../docs/project/semester-submission.md).
