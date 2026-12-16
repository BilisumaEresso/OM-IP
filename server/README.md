# OmishGo Shared REST API

**Semester submission role:** Shared backend for the User Web PWA and Administrator web application.  
**Stack:** Node.js, Express, REST and MongoDB Atlas.  
**Authentication:** JWT, bcrypt and role-based access.  
**Images:** Cloudinary where enabled.

No server implementation, package manifest or final endpoint contract exists yet.

## Responsibilities

- Authenticate users and enforce role-based authorization for Farmer, Buyer and Administrator.
- Support account/profile and administrator approval workflows.
- Create and manage Farmer listings.
- Support eligible Buyer search and listing discovery.
- Enforce quantity validation for order requests.
- Record order request status and agreed details without treating requests as completed sales.
- Support Farmer–Buyer messaging and relevant notifications.
- Store distinct market-observed, asking and completed-order price records.
- Store manual transport-arrangement details.
- Provide authorized administrator oversight.
- Validate inputs and uploaded images; protect personal data.

## Server-side invariants

- Requested quantity satisfies applicable product/platform minimum and Farmer minimum.
- Requested quantity does not exceed current available listing quantity.
- The order request remains distinct from a completed sale.
- No payment processing, escrow or platform-held funds.
- No Driver role, driver assignment, automated dispatch or live GPS in the MVP.
- Price types remain distinct; available provenance is preserved.
- Offline drafts are not published until server confirmation.

## Setup preparation

1. Do not create or commit a real `.env` file.
2. Copy `.env.example` to a local `.env` only when implementation begins; populate it from approved secret sources.
3. Use synthetic development data.
4. Confirm Chapter Three attributes before deciding persistence schema.
5. Confirm API contracts before adding routes or tests.

All endpoint names, payloads, MongoDB collections, indexes, deployment settings and notification mechanisms remain TBD. See [API draft](../docs/design/api.md) and [data-model draft](../docs/design/data-model.md).
