# Production REST API Server

**Purpose:** Shared production backend for the Mobile, User Web and Administrator applications.  
**Selected stack:** Node.js, Express, REST and MongoDB Atlas.  
**Authentication:** JWT, bcrypt and role-based access.  
**Images:** Cloudinary.

**Status:** Production workspace reserved for the next semester.

The current-semester prototype projects under `prototypes/` are separate demonstrators. They must not be confused with or silently coupled to this future production API.

## Planned production responsibilities

- Authenticate users and enforce role-based authorization.
- Implement account/profile/approval workflows.
- Implement Farmer listings and Buyer search/filter.
- Enforce quantity and availability rules for order requests.
- Store order details/status without treating them as proof of off-platform payment.
- Support messaging, notification, price-information and manual transport workflows.
- Support authorized Administrator oversight.
- Validate inputs and uploaded images; protect personal data.

## Server-side invariants

- Requested quantity satisfies the applicable product/platform minimum and Farmer minimum.
- Requested quantity does not exceed current available listing quantity.
- The order request remains distinct from a completed sale.
- No payment processing, escrow or platform-held funds.
- No Supplier/Driver role, driver assignment, automated dispatch or live GPS in the MVP.
- Price types remain distinct; available provenance is preserved.
- Offline drafts are not published until server confirmation.

## Setup preparation

1. Do not create or commit a real `.env` file.
2. Copy `.env.example` to a local `.env` only when production implementation begins; populate it from approved secret sources.
3. Use synthetic development data.
4. Confirm Chapter Three attributes before deciding persistence schema.
5. Confirm API contracts before adding routes or tests.

All endpoint names, payloads, MongoDB collections, indexes and deployment settings remain TBD. See [API draft](../docs/design/api.md) and [data-model draft](../docs/design/data-model.md).
