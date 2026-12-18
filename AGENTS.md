# AI Coding Assistant Guidance

## Project identity

OmishGo is an Addis Ababa University Industrial Project I group project: **A Mobile and Web Platform for Agricultural Marketplace, Market Price Analysis, and Transport Coordination**. The development method is the Prototyping Model.

## Critical project layout

There are two delivery stages. Never mix their code or describe one as the other.

### Current semester: working prototype projects

- `prototypes/mobile/`: mobile-first Farmer/Buyer PWA prototype.
- `prototypes/admin-web/`: responsive Administrator web prototype.

These are independent, working demonstration projects. They are not static screenshot collections. Implement selected interactions, forms, validation and state changes so the project can be demonstrated. Synthetic local data may be used. Explicitly label simulated behavior.

### Next semester: production application workspaces

- `mobile/`: production Farmer/Buyer React Native + Expo application.
- `web/`: production Farmer/Buyer user-facing React website.
- `admin-web/`: production Administrator React web application.
- `server/`: production Node.js/Express REST API and MongoDB Atlas backend.

Do not place this semester's prototype code in the root production folders. Do not copy prototype code into production and assume it is production-ready.

## Source authority

1. Chapters One, Two and Three are authoritative for academic scope, original technology selections, requirements and conceptual analysis.
2. If repository guidance conflicts with a chapter, follow the chapter and report the discrepancy.
3. If chapters conflict with each other, record the disagreement explicitly. Do not silently choose.
4. The PWA is the delivery format of the current-semester mobile prototype; it does not replace the planned React Native/Expo production application.
5. Preserve source IDs exactly: FR-01–FR-18, NFR-01–NFR-12, BR-01–BR-16 and UC-01–UC-08.
6. Do not invent requirement wording, priorities, phase names, WBS codes/assignments, class attributes, endpoints, collections, partner commitments, findings, dates, usernames or test results.

## MVP actors and scope

Actors: Farmer, Buyer (eligible agricultural bulk buyer) and Administrator.

Included: registration/authentication; profiles and roles; account approval; Farmer listings; Buyer search/filter/details; quantity validation; communication; order request/status; notifications; market-price information and basic comparison where data are sufficient; manual transport details; Administrator oversight; three-language UI; selected offline support.

Outside MVP: Supplier and Driver roles/workflows; integrated/platform-managed payments; automated driver assignment/dispatch; live GPS; ratings; full analytics and predictive forecasting; small-quantity consumer sales.

## Non-negotiable business rules

- Requested quantity must satisfy both the applicable product/platform minimum and the Farmer-set minimum, and must not exceed available listing quantity. There is no universal bulk threshold.
- An order request is not a completed sale until the Farmer responds and the parties agree on terms.
- Buyer and Farmer arrange/settle payment directly. OmishGo does not process, hold or guarantee payment.
- Farmers use the platform free. Buyers pay a service fee; amount and collection method are TBD.
- Transport is manually coordinated by the parties; no Driver assignment or live vehicle tracking in the MVP.
- Distinguish market-observed, Farmer listing/asking and successfully completed-order prices.
- Preserve available source, date, location/market, product, unit and price-type context. Do not manufacture missing provenance.
- A local draft is not published or final until server synchronization/confirmation in production. Prototype state must be clearly described as simulated.

## Prototype implementation guidance

- Build working, self-contained prototype projects under `prototypes/mobile/` and `prototypes/admin-web/`.
- Keep each prototype independently runnable, with its own setup instructions and documented tooling.
- Use synthetic data only. Never connect a prototype to production databases or credentials.
- Demo authentication and client-side role selection are not production security controls.
- Enforce business rules in the interaction flows so evaluators can observe expected behavior, while clearly noting that authoritative validation belongs in the production API.
- The mobile prototype should be a responsive/installable PWA for supported Android browsers.
- Both current-semester prototypes (`prototypes/mobile/` and `prototypes/admin-web/`) use **English exclusively**. Amharic and Afaan Oromo localization (`FR-17`, `NFR-02`) remain part of the approved MVP scope and are deferred to next-semester production development; keep prototype copy cleanly structured so localization can be added later without restructuring.
- Define offline caching deliberately; do not put private or real user information in service-worker caches.
- Do not build unrelated one-off static HTML screens instead of the working prototype projects.

## Production design constraints

- Mobile: React Native with Expo. User website: React. Admin web: React. API: Node.js/Express REST. Database: MongoDB Atlas.
- Authentication: JWT, bcrypt and role-based access. Images: Cloudinary. Native offline storage: AsyncStorage.
- Farmer surfaces use forest green (`#1B5E20`); Buyer surfaces use trust blue (`#1565C0`); shared mobile bottom navigation uses Figma's white docked bottom tab bar (`#FFFFFF`).
- Use large touch targets, limited text, meaningful icons and numeric presentation.
- Currency is shown as `amount ETB` (e.g., `11,400 ETB`), and the standardized agricultural measurement unit is `Kuntal (100 kg)`.
- In production (when Amharic and Afaan Oromo localization are implemented), long labels must wrap and translations require competent-speaker review.
- Optimize production mobile flows for lower-end Android devices and limited connectivity.

## Security and privacy

- Never commit API keys, tokens, credentials, private keys, production database exports or real .env files.
- `server/.env.example` must contain variable names with blank values only.
- Do not add phone numbers, email addresses, interview-participant identities, recordings or production personal data to repository content, fixtures or screenshots.
- Use synthetic, clearly fictional sample data.
- Do not log passwords, tokens, private messages or unnecessary personal data.
- Treat uploaded content as untrusted input.
- Do not claim a security control, test or deployment exists unless implemented and verified.

## Working style

- Inspect existing files before editing; make the smallest safe change.
- Keep prototype code and production code in their respective directories.
- Explain assumptions and unresolved decisions in relevant docs or pull requests.
- Distinguish planned, in-progress, implemented, tested and deployed work accurately.
