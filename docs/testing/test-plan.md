# Prototype and MVP Test Plan

**Status: planned.** This repository documentation does not claim that application prototypes, production code or an executable test suite are complete.

## Testing objectives

For this semester, verify the two working prototype projects and their demonstrable flows. Production-level API, security and integration testing will be expanded when the root production workspaces are implemented.

## Test targets

| Target | Directory | Main focus |
|---|---|---|
| Mobile PWA prototype | `prototypes/mobile/` | Farmer/Buyer flows, responsive behavior, PWA installation, local demo state and selected offline behavior |
| Administrator prototype | `prototypes/admin-web/` | Admin demo session, account review, listing/order oversight and state feedback |
| Production clients/backend | Root `mobile/`, `web/`, `admin-web/`, `server/` | Next-semester production test scope; not implemented in this scaffold |

## Semester prototype test scenarios

| Test ID | Scenario | Expected result |
|---|---|---|
| P-01 | Open mobile prototype on narrow phone viewport | Layout remains usable without horizontal overflow |
| P-02 | Install mobile PWA on a supported Android browser | PWA installs and opens in configured display mode |
| P-03 | Enter Farmer demo flow | Farmer-specific navigation and demo functions are available |
| P-04 | Create/edit a demo listing | Required fields validate and synthetic listing state updates |
| P-05 | Enter Buyer demo flow | Buyer-specific navigation and marketplace functions are available |
| P-06 | Search/filter demo listings | Results respond to selected search/filter values |
| P-07 | Submit quantity below platform/product minimum | Prototype shows clear validation and does not create the request |
| P-08 | Submit quantity below Farmer minimum | Prototype shows clear validation and does not create the request |
| P-09 | Submit quantity above available listing quantity | Prototype prevents the request |
| P-10 | Submit valid order request | Demo request is created with a request status, not a completed-sale status |
| P-11 | View price information | Observed, asking and completed-order price types remain distinct |
| P-12 | Review pending accounts in admin prototype | Synthetic accounts and approve/reject demo actions work |
| P-13 | Review listings/orders in admin prototype | Admin can inspect synthetic records and see status changes |
| P-14 | Use mobile prototype offline | Only explicitly supported local demo behavior is available and clearly indicated |
| P-15 | Reload or reset prototype data | Documented demo reset behavior works and returns to known synthetic seed data |
| P-16 | View long Amharic/Afaan Oromo labels *(Deferred to next-semester production)* | Semester prototypes are English-only; multi-script wrapping/localization checks move to next-semester production (`FR-17`, `NFR-02`) |
| P-17 | Review payment and transport presentation | UI clearly states direct payment and manually arranged transport; no real processing/assignment is implied |

## Production test scope for next semester

- Unit tests for server-side quantity rules, state transitions, price types and authorization.
- Integration tests for mobile/web clients with the REST API, MongoDB, Cloudinary and notifications.
- Role-based access and security tests on every protected API operation.
- Offline synchronization, server-confirmed publication, retries and conflict behavior.
- End-to-end Farmer, Buyer and Administrator workflows.
- Lower-end Android compatibility and language/layout usability.
- PWA-specific installability/cache checks for prototype and relevant web clients.

## Test data and evidence

Use fictional accounts, listings, messages and price records. Never use actual contact information, interview participants, production records or credentials. Record test ID, project/version/commit, environment, synthetic-data reference, actual result, pass/fail, defect link and tester role. Redact tokens and personal information.

## Entry/exit criteria

Set the supported browser/device matrix, acceptance thresholds and test sign-off roles before evaluating the prototypes. Do not invent benchmark numbers. For semester submission, exit when the agreed demonstration scenarios pass, known limitations are documented, critical prototype defects are addressed or accepted, and the advisor/team review is recorded.
