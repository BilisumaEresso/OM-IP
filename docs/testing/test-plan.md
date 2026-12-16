# MVP / PWA Test Plan

**Status: planned.** This repository setup does not claim that application implementation or an executable test suite is complete.

## Objectives

Verify the functional and non-functional requirements; validate role access, quantity rules, order status, price-type integrity, direct-payment/manual-transport boundaries, PWA behavior, offline synchronization, language layout and lower-end Android compatibility.

## Planned test levels

| Level | Focus | Status |
|---|---|---|
| Unit | Quantity eligibility, state transitions, price types, role checks and localization helpers | Planned |
| Integration | Both web clients with REST API, MongoDB, Cloudinary and notifications | Planned |
| System | End-to-end Farmer, Buyer and Administrator workflows | Planned |
| Security | Authentication, authorization, input validation, upload restrictions and data exposure | Planned |
| PWA | Manifest validity, service-worker registration, installability and offline/cache behavior | Planned |
| Usability | Touch targets, labels, numeric clarity, translations and usability walkthroughs | Planned |
| Offline | Draft/cache, synchronization, retries and server confirmation | Planned |
| Acceptance | Review against source requirements with advisor/team and intended users where available | Planned |

## Core scenarios

| Test ID | Scenario | Expected result |
|---|---|---|
| T-01 | Farmer/Buyer account registration and login | Account is created/authenticated with appropriate role and status |
| T-02 | Pending account tries restricted marketplace action | Access is denied until approval where required |
| T-03 | Authorized Administrator reviews account | Only authorized admin action changes approval state |
| T-04 | Farmer creates a valid listing online | Server validates and returns saved/published state |
| T-05 | Farmer creates listing while offline | Local draft is visibly pending and not shown as published |
| T-06 | Offline draft synchronizes successfully | Listing is marked published only after server confirmation |
| T-07 | Buyer browses, searches and filters | Matching available listings or clear no-results response |
| T-08 | Quantity is below platform/product minimum | Request is rejected with a clear validation message |
| T-09 | Quantity is below Farmer minimum | Request is rejected with a clear validation message |
| T-10 | Quantity exceeds availability | Request is rejected; listing cannot be oversold |
| T-11 | Quantity satisfies all limits | Order request is created, not marked as completed sale |
| T-12 | Farmer responds and parties agree terms | Current order status and agreed details are recorded |
| T-13 | Market-observed/asking/completed-order prices viewed | Types remain distinct with provenance/context |
| T-14 | Market data insufficient for comparison | UI explains limitation; no unsupported suggestion |
| T-15 | Payment is discussed | UI makes direct payment boundary clear; no platform checkout |
| T-16 | Transport details are recorded | Manual arrangement only; no driver assignment/live GPS |
| T-17 | Messaging/click-to-call fallback used | Only authorized participants can access message context/contact action |
| T-18 | Unauthorized role attempts protected action | Server rejects the action |
| T-19 | Long Amharic/Afaan Oromo labels displayed | Text wraps without clipping or overflow |
| T-20 | Core user flow on lower-capability Android device | Supported flow remains usable within agreed acceptance criteria |
| T-21 | User installs PWA on supported Android browser | App is installable and opens in the configured display mode |
| T-22 | Service worker handles approved offline assets | Offline behavior matches the documented cache policy |
| T-23 | Private account/API data is requested while offline | Sensitive data is not exposed from a public/shared cache |
| T-24 | Administrator opens the admin web workspace | Only an authorized Administrator can access protected admin records/actions |

## Boundary and negative tests

- Requested quantity exactly equals platform minimum, Farmer minimum and availability.
- Quantity is below either minimum by the smallest allowed increment.
- Requested quantity exceeds availability by the smallest allowed increment.
- Listing availability changes between search and request submission.
- Duplicate submission/retry after network interruption.
- Expired/invalid session and unauthorized role access.
- Invalid, unsupported or oversized image upload.
- Missing price provenance/context fields.
- Attempts to compare incompatible products, units, locations, dates or price types.
- Server failure while an offline draft is pending.
- Synchronization retry must not create duplicate listings or orders.
- Service-worker cache must not retain private API data or sensitive account pages for public offline use.
- PWA is opened after a new deployment; stale cached app assets must not leave the client in an inconsistent state.

## Test data and evidence

Use fictional accounts, listings, messages and price records. Never use actual contact information, interview participants, production records or credentials. Record test ID, build/commit, environment, synthetic-data reference, actual result, pass/fail, defect link and tester role. Redact tokens and personal information from evidence.

## Entry/exit criteria

Numeric performance thresholds, supported Android/browser matrix, capacity targets and acceptance sign-off responsibilities are TBD until NFR targets and project environment are confirmed. Do not invent benchmark numbers. Exit when required scenarios pass, failures are documented, critical defects are addressed or explicitly accepted, and the advisor/team review is recorded.
