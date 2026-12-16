# High-Level Architecture

**Status: DRAFT.** This is the proposed logical architecture for the semester PWA deliverable. It does not fix final modules, API endpoints, database collections or deployment configuration.

## Components

| Component | Selected technology / approach | Responsibility |
|---|---|---|
| User web PWA | React | Farmer and Buyer registration, listings, discovery, communication, order requests, price information and selected offline support |
| Admin web | React | Administrator account review, authorization-controlled oversight and marketplace administration |
| Shared REST API | Node.js, Express | Authentication, authorization, input validation, business rules and services used by both web clients |
| Database | MongoDB Atlas | Persistent application data; exact collections/schema remain TBD |
| Image service | Cloudinary | Listing image storage/delivery where enabled |
| PWA runtime | Web app manifest and service worker | Installability and selected offline/cache behavior; exact strategy TBD |
| Browser storage | TBD | Selected local drafts/cache; avoid storing sensitive data in public caches |
| Localization resources | JSON files | English, Amharic and Afaan Oromo interface text |

## Logical view

```text
Farmer / Buyer Browser or Installed PWA
                 │
                 ▼
          User Web PWA (web/)
                 │
                 │ HTTPS / REST
                 ▼
          Shared API (server/)
                 │
        ┌────────┴────────┐
        ▼                 ▼
 MongoDB Atlas        Cloudinary
        ▲
        │ HTTPS / REST
        │
 Admin Web (admin-web/)
        ▲
        │
 Administrator Browser

PWA manifest + service worker: installability and selected asset/data caching.
Local draft state is not authoritative; server confirmation is required before publication.
```

## Architectural constraints

- Both frontends use the shared API and approved business contracts.
- JWT authentication, bcrypt password handling and role-based authorization.
- Server-side authorization and business-rule validation are authoritative.
- A client must not grant itself Administrator privileges.
- Validate order quantities against both applicable minimums and current listing availability.
- Preserve order-request state separately from completed-sale status and off-platform payment.
- Payment is direct between Farmer and Buyer; OmishGo does not process, hold or guarantee funds.
- Transport is arranged manually by the parties; no Driver role, assignment or live tracking in MVP.
- Keep price types distinct and preserve available provenance/context.
- Optimize the user-facing PWA for lower-end Android phones and intermittent connectivity.
- Local draft/cache state must be visibly distinguished from server-confirmed state.
- Do not cache private API responses or sensitive account data in shared/public cache storage.

## PWA design decisions

The web app manifest, service-worker registration, cache strategy, browser storage, installability testing and offline synchronization behavior must be specified before implementation. The current source documents select AsyncStorage for a native mobile app; that selection does not automatically define browser-side storage for the PWA.

## Deployment direction

The selected deployment tools include Render and Vercel. Exact services, environments, URLs, deployment pipeline, HTTPS configuration, monitoring, backups and operational owners are not yet specified. No deployment is claimed to exist.

## Decisions still required

- React build tooling and PWA library.
- Shared UI components versus separately deployed frontends.
- API contract and authentication/session details.
- Persistence mapping and MongoDB indexes.
- Notification transport/delivery behavior.
- Browser storage, offline cache and conflict-resolution policy.
- Upload validation, size limits and ownership.
- Hosting environments, backups, monitoring and recovery.
