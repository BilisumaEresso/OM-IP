# Production Administrator Web Application

**Purpose:** Administrator workspace for the OmishGo platform.  
**Selected stack:** React.  
**Status:** Production workspace reserved for the next semester.

This is the root-level production admin web application. It is separate from the current-semester Administrator prototype in [`prototypes/admin-web/`](../prototypes/admin-web/README.md).

## Primary actor

**Administrator** — an authorized person responsible for account review and operational oversight of the platform.

## Planned production responsibilities

- Secure Administrator sign-in and role verification.
- View pending accounts and approve or reject eligible accounts.
- View and manage authorized user records.
- Review, moderate or manage listings according to approved permissions.
- Oversee order requests, agreed details and status.
- Access and manage authorized market-price records.
- Review core marketplace activity needed for MVP administration.

## Security requirements

- Administrative permissions must be checked by the shared API on every protected action.
- Never allow a public user to self-assign the Administrator role.
- Do not expose unnecessary personal data.
- Do not store passwords, tokens or secrets in source files.
- Use synthetic account and listing data during development and demonstrations.

## Constraints

- Keep the interface within the initial MVP.
- Do not add full analytics/forecasting, Supplier/Driver administration, payment processing or automated transport operations.
- Use a clear responsive administration layout.
- Keep order requests distinct from completed sales.
- Do not imply OmishGo guarantees payments or transport.

No production application code or dependency manifest is initialized here yet. Production implementation is planned for the next semester.
