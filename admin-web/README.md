# OmishGo Administrator Web

**Purpose:** Administrator workspace for the OmishGo platform.  
**Semester deliverable:** Working, responsive web application within the PWA-based submission.  
**Frontend:** React.  
**Backend:** Shared Node.js/Express REST API in `server/`.

This directory contains the administrator interface that previously occupied `web/`. The user-facing Farmer/Buyer marketplace now lives in [`web/`](../web/README.md).

## Primary actor

**Administrator** — an authorized person responsible for account review and operational oversight of the platform.

## Planned working workflows

- Secure administrator sign-in and role verification.
- View pending accounts and approve or reject eligible accounts.
- View and manage authorized user records.
- Review, moderate or manage listings according to approved permissions.
- Oversee order requests, agreed details and status.
- Access and manage authorized market-price records.
- Review core marketplace activity needed for MVP administration.

The dashboard must remain within the initial MVP. Full analytics, forecasting, supplier/driver administration, payment processing and automated transport operations are outside this submission scope.

## Security requirements

- Administrative permissions must be checked by the API on every protected action.
- Never allow a public user to self-assign the Administrator role.
- Do not expose unnecessary personal data.
- Do not store passwords, tokens or secrets in source files.
- Use synthetic account and listing data during development and demonstrations.

## UI requirements

- Clear responsive desktop/tablet layout; usable on smaller screens where practical.
- Dark navy shared navigation direction.
- Clear account, listing and order statuses.
- Long Amharic and Afaan Oromo labels must wrap if those screens expose localized content.
- Do not communicate that an order request is a completed sale or that OmishGo guarantees payment or transport.

## Development status

No frontend source code, package manifest, PWA manifest, service worker or API integration has been initialized here. This README describes the intended product workspace, not implemented functionality.

See [Semester Submission Plan](../docs/project/semester-submission.md), [use cases](../docs/requirements/use-cases.md), [business rules](../docs/requirements/business-rules.md) and [security policy](../SECURITY.md).
