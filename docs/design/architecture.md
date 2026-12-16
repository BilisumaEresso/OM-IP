# High-Level Architecture

**Status: DRAFT.** This document separates the current semester's prototype projects from the planned production architecture. It does not fix final modules, API endpoints, database collections or deployment configuration.

## A. Current semester: prototype projects

| Project | Directory | User | Format | Data approach |
|---|---|---|---|---|
| Mobile marketplace prototype | `prototypes/mobile/` | Farmer and Buyer | Mobile-first PWA | Synthetic local demo data; browser storage/demo API approach TBD |
| Administrator prototype | `prototypes/admin-web/` | Administrator | Responsive browser-based web prototype | Synthetic local demo data; browser storage/demo API approach TBD |

The prototypes should be independently runnable and demonstrable. They may simulate state transitions with synthetic records. Do not treat demo authentication or client-side validation as production security controls. Do not connect prototype code to production databases or credentials.

## B. Next semester: production system

| Component | Selected technology | Responsibility |
|---|---|---|
| Native mobile client | React Native, Expo (`mobile/`) | Farmer and Buyer mobile application |
| User website | React (`web/`) | Farmer and Buyer browser experience |
| Administrator website | React (`admin-web/`) | Administrator account review and authorized oversight |
| Shared REST API | Node.js, Express (`server/`) | Authentication, authorization, validation and application services |
| Database | MongoDB Atlas | Persistent production records; exact collections/schema TBD |
| Image service | Cloudinary | Listing image storage/delivery where enabled |
| Native offline storage | AsyncStorage | Selected mobile drafts/cache |
| Localization resources | JSON files | English, Amharic and Afaan Oromo |

## Production logical view

```text
Farmer / Buyer Mobile App (mobile/) ─┐
Farmer / Buyer User Website (web/) ──┼── HTTPS / REST API (server/)
Administrator Website (admin-web/) ─┘              │
                                          ┌─────────┴─────────┐
                                          ▼                   ▼
                                    MongoDB Atlas         Cloudinary

Current semester prototype projects are separate:
prototypes/mobile/       → Mobile-first Farmer/Buyer PWA
prototypes/admin-web/    → Administrator web prototype
```

## Shared business constraints

- Production clients use the shared API and approved business contracts.
- JWT authentication, bcrypt password handling and role-based authorization.
- Server-side authorization and business-rule validation are authoritative.
- Requested quantity must satisfy the applicable product/platform minimum and Farmer minimum, and must not exceed availability.
- Preserve order-request state separately from completed-sale status and off-platform payment.
- Payment is direct between Farmer and Buyer; OmishGo does not process, hold or guarantee funds.
- Transport is arranged manually by the parties; no Driver role, assignment or live tracking in MVP.
- Keep price types distinct and preserve available provenance/context.
- Local drafts must be visibly distinguished from server-confirmed state.

## Prototype-specific constraints

- Build functional demonstrations, not disconnected screen-only HTML mockups.
- Use synthetic data and clear demo-mode messaging.
- A prototype may simulate authentication, notification and workflow state; do not claim these are production-secure or connected to real services.
- The mobile PWA should be installable on supported Android browsers and demonstrate selected offline behavior.
- Do not place private or real user information in service-worker caches or browser storage.

## Decisions still required

- Framework/build tool for each prototype.
- Whether prototypes use local browser repositories or a shared demonstration API.
- PWA installability requirements for the admin prototype.
- Production module boundaries, API contracts and authentication/session details.
- MongoDB collections, indexes and persistence mapping.
- Notification delivery mechanism.
- Production offline synchronization and conflict-resolution policy.
- Hosting environments, backup, monitoring and recovery.
