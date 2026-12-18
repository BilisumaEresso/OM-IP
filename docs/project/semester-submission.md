# Semester Submission Plan

**Purpose:** define the working software prototypes that the team intends to build, demonstrate and submit for this semester.

## Delivery decision

The current semester deliverable consists of **two independent working prototype projects** under `prototypes/`:

| Prototype | Directory | Target users | Format |
|---|---|---|---|
| Mobile marketplace prototype | `prototypes/mobile/` | Farmer and Buyer | Mobile-first installable PWA |
| Administrator prototype | `prototypes/admin-web/` | Administrator | Responsive browser-based web prototype |

The deliverable is not a collection of static HTML pages. Each prototype should provide usable navigation and demonstrate selected end-to-end workflows with working forms, validation, state changes and synthetic data.

The prototypes are intentionally simplified. Their purpose is to demonstrate the proposed product and gather feedback during this semester, not to establish production infrastructure or operate a real marketplace.

## Production implementation is a later phase

The root-level application folders are reserved for the production implementation planned for the next semester:

| Root directory | Production purpose | Technology |
|---|---|---|
| `mobile/` | Farmer/Buyer native mobile app | React Native, Expo |
| `web/` | Farmer/Buyer user-facing website | React |
| `admin-web/` | Administrator web platform | React |
| `server/` | Shared production REST API and data layer | Node.js, Express, MongoDB Atlas |

Keep prototype implementation inside `prototypes/mobile/` and `prototypes/admin-web/`. Do not move prototype source into production folders as a shortcut or silently treat prototype code as production-ready.

## Relationship to the academic chapters

This arrangement preserves the project's overall scope and technology selections:

- Chapter One specifies React Native/Expo for the Farmer/Buyer mobile application and React for the administration web interface.
- The PWA is the **format of the mobile prototype submitted this semester**. It does not replace the planned native React Native/Expo production app.
- The root `web/` folder is the planned Farmer/Buyer user-facing production website, and `admin-web/` is the production Administrator interface.
- This clarification changes the semester demonstration packaging and repository organization; it does not change the three actors, approved MVP capabilities or business rules.
- If the advisor requires a different semester prototype medium, record that decision explicitly rather than rewriting the academic chapters.

## Prototype expectations

### 1. Mobile marketplace PWA — Farmer and Buyer

The mobile prototype should be usable in a phone browser and installable as a PWA on supported browsers. It should demonstrate a coherent subset of the user journeys:

- Farmer/Buyer demo entry and role-specific navigation.
- Farmer dashboard and produce listing creation/editing.
- Buyer browse/search/filter and listing details.
- Order request validation and Farmer response/status.
- Messaging and price information where prioritized.
- English-only interface for the current-semester prototypes (Amharic and Afaan Oromo localization under `FR-17`/`NFR-02` are explicitly deferred to next-semester production development, with copy structured cleanly for future localization).
- Approved Figma design (`OmishGo---final`) as the visual baseline, using its white docked bottom navigation bar, `amount ETB` currency display (`11,400 ETB`), and `Kuntal (100 kg)` measurement convention.

### 2. Administrator web prototype

The admin prototype should demonstrate:

- Administrator demo entry.
- Pending account queue and approve/reject interaction.
- User/listing oversight with synthetic data.
- Order request and status overview.
- Market-price record views with separate price types.
- Clear admin navigation and action feedback.

## Working prototype versus production system

The prototype projects may use local synthetic data and browser storage to make the demonstration interactive. This is a prototype simulation, not the authoritative production backend:

- Do not use real user accounts, phone numbers, emails or personal information.
- Do not connect to production databases or use production credentials.
- Clearly label demo-mode authentication, simulated notifications, messages and state changes.
- Do not claim that simulated actions create real orders, sales, payments or transport arrangements.
- Enforce the domain rules in the prototype interactions so evaluators can see the intended behavior; production security and authoritative validation will be implemented in the shared server next semester.

Whether the two prototypes share a small demonstration API or use independent local repositories is an implementation decision for the team. Keep their data synthetic and keep the production server workspace separate.

## Acceptance checklist for the semester submission

- [ ] Both prototype projects exist under `prototypes/` and have their own setup/run instructions.
- [ ] The mobile marketplace prototype runs as a responsive PWA and can be installed on a supported Android browser.
- [ ] Farmer and Buyer demo journeys are distinct and interactive.
- [ ] The Administrator prototype demonstrates the account review and oversight journeys.
- [ ] Forms validate required fields and show success/error feedback.
- [ ] Order quantity validation checks applicable platform/product minimum, Farmer minimum and current availability.
- [ ] Order requests are never represented as completed sales.
- [ ] Market-observed, asking and completed-order prices remain separate.
- [ ] Payment is clearly outside the platform; no checkout, escrow or fund handling is simulated as a real service.
- [ ] Transport is manually arranged; no Driver assignment or live GPS is presented.
- [ ] Synthetic data only; demo mode is clearly disclosed.
- [ ] English-only prototype copy verified (Amharic/Afaan Oromo deferred to next-semester production).
- [ ] Main production folders remain separate from prototype projects.
- [ ] The team records actual test results and prepares a repeatable demonstration.

This is a target checklist, not a claim that the prototype work has already been implemented or tested.

## Open implementation decisions

| Decision | Status |
|---|---|
| UI framework/build tool for the mobile PWA prototype | Decided: React 19 + Vite 8 + Tailwind CSS v4 + React Router + Lucide + Vitest + `vite-plugin-pwa` |
| UI framework/build tool for the Administrator prototype | Decided: React 19 + Vite 8 + Tailwind CSS v4 + React Router + Lucide + Vitest |
| Local mock data and browser-storage approach | Decided: Independent origin-isolated `localStorage` repositories + aligned synthetic seed data + `resetDemoData()` |
| Whether a small demo API will be shared between the two prototypes | Decided: No shared demo API; prototypes remain strictly frontend-only |
| Whether Administrator prototype also needs PWA installation | No (desktop/tablet responsive web prototype) |
| Prototype demo accounts and reset mechanism (synthetic only) | Decided: Pre-seeded synthetic Farmer, Buyer and Administrator demo personas + `resetDemoData()` |
| Prototype language scope | Decided: English-only for both semester prototypes; Amharic and Afaan Oromo deferred to next-semester production |
| Exact semester feature priorities and demonstration script | Milestone roadmap in progress |
| Production app initialization plan for next semester | TBD |
