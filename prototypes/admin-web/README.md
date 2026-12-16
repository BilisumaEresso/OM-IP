# OmishGo Administrator Prototype

**Semester deliverable:** Working responsive browser-based web prototype.  
**Actor:** Administrator.  
**Status:** Planned — project implementation has not yet started.

This is the current-semester administrator demonstration project. It is separate from the production Administrator application in the root `admin-web/` directory.

## Prototype goals

Build a simple but interactive admin workspace that demonstrates the core administrator responsibilities with synthetic data.

### Demonstration workflows

- Enter a clearly identified Administrator demo session.
- View a dashboard summary using synthetic counts and records.
- Browse pending Farmer/Buyer accounts.
- Open an account summary and approve/reject a demo account.
- Review and moderate synthetic produce listings.
- View order requests and their statuses without treating requests as completed sales.
- Browse market-price records while distinguishing market-observed, asking and completed-order price types.
- Show an audit/activity history for demo actions where practical.

## Interaction expectations

- Responsive browser UI suitable for laptop/desktop and tablet demonstration.
- Clear navigation and status labels.
- Working filters, detail views, confirmation dialogs and state changes for the selected demo workflows.
- Visible demo-mode notice; no live account management.
- Use synthetic data only. Never use real user records, phone numbers, emails, identity documents or production credentials.
- Any simulated sign-in/authorization is only a demonstration and is not a security control.

## Required business-rule demonstrations

- Only the Administrator demo role sees the admin workspace in the prototype flow.
- Order requests remain distinct from completed sales.
- Price types remain distinct and available source/date/location/product/unit context is shown honestly.
- The prototype must not process payments, store funds, guarantee payment or assign transport.
- Supplier and Driver administration, live GPS, integrated payments and full analytics/forecasting are out of scope.

## Suggested project structure

The final implementation structure is a team decision. Keep this prototype independent from the production admin app:

```text
prototypes/admin-web/
├── public/              # Static assets and optional PWA assets
├── src/
│   ├── app/             # Admin shell and routes
│   ├── features/        # Accounts, listings, orders, price records
│   ├── data/            # Synthetic demo data and local repositories
│   └── components/      # Reusable admin UI
├── package.json
└── README.md
```

This is a suggested structure, not a requirement to pre-create empty folders.

## Traceability

Relevant source IDs include FR-03, FR-16, UC-02, UC-08, BR-03 and BR-15, with other requirements applied where the prototype exposes those records.

## Production boundary

Do not put this prototype source in root `admin-web/`. The production administrator application is planned for the next semester.

See [Semester Submission Plan](../../docs/project/semester-submission.md).
