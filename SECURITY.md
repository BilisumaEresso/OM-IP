# Security and Data Protection

## Repository visibility

The repository was public when this scaffold was initialized. Assume every committed file is publicly readable. Do not commit confidential material, raw interview records, credentials or production data. Repository visibility and team access must be reviewed before any restricted material is stored.

## Secrets and environment files

- Never commit API keys, access tokens, JWT secrets, passwords, private keys, database credentials or Cloudinary credentials.
- Never commit a real `.env` file. `server/.env.example` is a template only and all values must remain blank.
- Configure local and deployment secrets through local environment configuration or the hosting provider's secret manager.
- If a secret is committed, assume it is exposed: revoke/rotate it immediately, then remove it from history using an approved process. Deleting a visible line does not invalidate a secret.
- Do not paste secrets into issues, pull requests, chat logs, screenshots or test output.

## Personal and research data

- Do not commit phone numbers, email addresses, identity documents, home addresses, private conversations or production personal data.
- Do not commit interview participant names, contact details, signatures, recordings or identifiable photos.
- Research findings in this public repository must be de-identified and aggregated.
- Keep any consented raw research material in an approved restricted location outside this public repository.
- Use synthetic records in development, prototypes, documentation and tests.
- Collect only information required for an approved project purpose and limit access by role.

## Authentication and authorization

- The selected approach is JWT authentication, bcrypt password hashing and role-based access.
- Never store or log plaintext passwords.
- Validate authorization on every protected API operation. Client-side navigation/button hiding is not an access-control boundary.
- Do not allow a public user to grant themselves Administrator privileges. The exact admin account provisioning method is an open decision.
- Apply least privilege to database, hosting, Cloudinary and GitHub access.
- Define appropriate session/token expiry and renewal rules during implementation; do not invent them in advance.

## Application and data safeguards

- Validate and normalize user input on the server.
- Restrict uploads by file type and size; do not trust client-provided MIME types or file names.
- Do not return internal or personal data unless required for an authorized task.
- Protect private messages and contact details from public listing views.
- Use HTTPS for deployed application traffic.
- Keep market-observed, asking and completed-order prices distinct. Do not compare incomplete or incomparable records as definitive market prices.
- Make clear that buyer and farmer payments are direct and not processed, held or guaranteed by OmishGo.
- Keep order requests and completed-sale evidence/status distinct.
- An offline draft is not published until server confirmation.

## Reporting a security concern

Do not create a public issue containing exploit details, credentials, personal data or a reproducible attack against a live service. Report concerns through a private team channel; the channel and incident-response owner are TBD. Include only the minimum information necessary to investigate. Rotate exposed credentials immediately.

## Open security decisions

| Decision | Status |
|---|---|
| Private reporting channel and incident-response contact | TBD |
| Data retention and deletion schedule | TBD |
| Administrator account provisioning and recovery | TBD |
| Production access owners, backup and recovery policy | TBD |
| Privacy/consent notice for field research | TBD |
