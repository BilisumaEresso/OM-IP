# Semester Submission Plan

**Purpose:** define the working product that the team intends to build and demonstrate for this semester's Industrial Project I submission.

## Delivery decision

The semester deliverable is a **working, simplified Progressive Web App (PWA)** for OmishGo. The team is not submitting a set of static HTML mockups or disconnected UI screens. The application should demonstrate real, connected workflows with shared backend persistence and role-based access.

The delivery has three coordinated workspaces:

| Workspace | Directory | Intended user | Deliverable |
|---|---|---|---|
| User web | `web/` | Farmer and Buyer | Responsive, mobile-first PWA marketplace |
| Admin web | `admin-web/` | Administrator | Web administration workspace for account review and marketplace oversight |
| Shared backend | `server/` | Both frontends | REST API, authentication, business rules and persistent data |

Both frontends use React. They connect to the shared Node.js/Express API and MongoDB Atlas. Exact frontend build tooling, PWA plugins, browser-storage mechanism and service-worker strategy are implementation decisions to be selected and documented before scaffolding.

## Academic source discrepancy / advisor confirmation

Chapter One, section 1.9, specifies React Native with Expo for the Farmer/Buyer mobile application and React for the browser-based administration interface. This semester delivery direction uses a PWA for the Farmer/Buyer experience instead of a separate native mobile app. The requirements chapters do not redefine the product actors or business workflows.

This is a **delivery/technology adaptation**, not a silent rewrite of the academic chapters. The team should obtain advisor confirmation and record the decision before final submission. Until then:
- Preserve the original Chapter One technology selection in the source-aligned project records.
- Describe the PWA as the team's semester implementation direction.
- Do not claim the academic chapter has been formally amended.
- Do not build a separate React Native/Expo app as part of this PWA-only submission unless the advisor changes the direction.

## Functional expectations

### User web PWA — Farmer and Buyer

The user-facing PWA should support the approved MVP workflows selected for the semester:

- Registration, login, account status and profile.
- Farmer listing creation and management.
- Buyer marketplace browsing, search, filters and listing details.
- Order request submission and Farmer response/status.
- Messaging and click-to-call fallback where implemented.
- Market-price information with clearly separated price categories.
- Notifications within the selected implementation approach.
- Manual transport details.
- English, Amharic and Afaan Oromo UI.
- Selected offline drafts/cache with clear synchronization state.

### Admin web — Administrator

The admin workspace should support:

- Secure Administrator authentication and authorization.
- Pending account review and approve/reject actions.
- Authorized user and listing oversight.
- Order/request status oversight.
- Access to authorized market-price records.
- Administrative actions supported by the MVP requirements.

The exact implemented feature set must be prioritized against original FR/NFR/BR/UC IDs. A workflow may be deferred only through an explicit team/advisor scope decision; do not quietly omit a source requirement.

### Shared backend

The server must remain authoritative for authentication, role access, business-rule enforcement, order state, listing availability and publication confirmation. Both frontends use the same approved API and data contracts.

## PWA baseline

The PWA implementation should define and verify:

- Responsive layouts, mobile-first for the Farmer/Buyer experience.
- Web app manifest with application name, icons, start URL, display mode and theme colors.
- Service worker and a documented caching strategy.
- HTTPS in deployed environments.
- Installability on supported Android browsers.
- Clear offline/online and synchronization states.
- Only selected, approved offline functions; never assume all features work offline.
- Server confirmation before a local listing draft is displayed as published.
- No sensitive account data or private API responses placed in a public/offline cache.

Exact browser support, icons, caching rules, offline storage and install testing matrix remain TBD until the technical design is selected.

## Semester acceptance checklist

The working submission should demonstrate, at minimum:

- [ ] User web and admin web run as separate, clearly named workspaces.
- [ ] Farmer and Buyer can access only their permitted user workflows.
- [ ] Administrator actions are role-protected by the API.
- [ ] A Farmer can create a listing and the server confirms its saved/published state.
- [ ] A Buyer can discover relevant available listings.
- [ ] An order request validates platform minimum, Farmer minimum and available quantity.
- [ ] Order request status is distinguishable from completed sale status.
- [ ] Market-observed, asking and completed-order prices remain separate.
- [ ] Payment remains direct between Farmer and Buyer; no platform checkout or escrow.
- [ ] Transport remains manually arranged; no driver assignment or live GPS.
- [ ] Selected offline draft behavior is tested, including failed synchronization.
- [ ] Core screens are usable on a lower-end Android phone and long Amharic/Afaan Oromo labels wrap.
- [ ] The team records the actual test results and demonstrates the completed flows.

This checklist is a delivery target, not a claim that these items have already been implemented or tested.

## Out of this semester's PWA delivery

- A separate native React Native/Expo application.
- Supplier and Driver accounts/workflows.
- Integrated or platform-managed payment.
- Automated driver assignment, dispatch or live GPS.
- Ratings/reviews.
- Full analytics and predictive forecasting.
- Small-quantity consumer sales.

These remain outside the current MVP unless the authoritative chapters and an approved scope change state otherwise.

## Open decisions

| Decision | Status |
|---|---|
| Advisor approval for PWA replacing the separate native mobile client this semester | Required / TBD |
| Whether the admin web should itself be installable as a PWA or remain a responsive web app | TBD |
| React build tooling and PWA implementation library | TBD |
| Browser storage for drafts/cache | TBD |
| Cache strategy and routes/data excluded from offline cache | TBD |
| Supported Android browsers and install test matrix | TBD |
| Exact semester feature priority and acceptance demonstration sequence | TBD |
| Deployment URLs and environment ownership | TBD |
