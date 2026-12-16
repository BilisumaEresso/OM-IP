# High-Level Architecture

**Status: DRAFT.** This is a logical architecture derived from the approved stack and scope. It is not a final deployment or module design.

## Components

| Component | Selected technology | Responsibility |
|---|---|---|
| Farmer and Buyer mobile client | React Native, Expo | Account access, listing management, marketplace search, messaging, order requests, price information and selected offline support |
| Administrator web client | React | Account review and administration of authorized marketplace records |
| REST API | Node.js, Express | Authentication, authorization, input validation, business rules and client-facing application services |
| Database | MongoDB Atlas | Persistent application data; exact collections/schema remain TBD |
| Image service | Cloudinary | Listing image storage/delivery where enabled |
| Local mobile storage | AsyncStorage | Selected drafts and cached information |
| Localization resources | JSON files | English, Amharic and Afaan Oromo interface text |

## Logical view

```text
Farmer / Buyer Mobile App ─┐
                           ├── HTTPS / REST API ─── MongoDB Atlas
Administrator Web App ─────┘            │
                                        ├── Cloudinary (images)
                                        └── Notification delivery (mechanism TBD)

Mobile AsyncStorage: selected drafts/cache only.
Server confirmation is required before a local draft is treated as published or final.
```

## Architectural constraints

- JWT authentication, bcrypt password handling and role-based authorization.
- Server-side authorization and business-rule validation are authoritative.
- A client must not grant itself Administrator privileges.
- Validate order quantities against both applicable minimums and current listing availability.
- Preserve order-request state separately from completed-sale status and off-platform payment.
- Payment is direct between farmer and buyer; OmishGo does not process, hold or guarantee funds.
- Transport is arranged manually by the parties; no Driver role, assignment or live tracking in MVP.
- Keep price types distinct and preserve provenance/context.
- Optimize for lower-end Android devices and intermittent connectivity.
- Local draft/cache state must be visibly distinguished from server-confirmed state.

## Deployment direction

The selected tools are Render, Vercel and Expo tooling. Exact services, environments, URLs, deployment pipeline, monitoring, backups and operational owners are not yet specified. No deployment is claimed to exist.

## Decisions still required

- Module boundaries and service responsibilities.
- API contract and authentication/session details.
- Persistence mapping and MongoDB indexes.
- Notification transport/delivery behavior.
- Offline synchronization and conflict-resolution rules.
- Upload validation, size limits and ownership.
- Hosting environments, backups, monitoring and recovery.
