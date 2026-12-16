# OmishGo

**A Mobile and Web Platform for Agricultural Marketplace, Market Price Analysis, and Transport Coordination**

Industrial Project I · School of Information Science · College of Natural and Computational Sciences · Addis Ababa University

| Project detail | Current position |
|---|---|
| Advisor | Lemlem H. |
| Development method | Prototyping Model |
| Stage | MVP development has only recently begun |
| Institutional status | Student group project; not commissioned by a company |
| Pilot status | No confirmed pilot or deployment site |
| Requirements gathering | Meki farmers' union and cooperatives agreed to participate; the planned interviews have not yet been conducted. Koka is unconfirmed. |

## Purpose

OmishGo is a planned mobile and web platform to support agricultural product trading, basic market-price information and transport coordination. The initial MVP connects farmers and eligible agricultural bulk buyers. It provides structured listings, buyer discovery, communication, order requests, market-price records and manual transport coordination.

## MVP actors

| Actor | Role |
|---|---|
| Farmer | Creates and manages own produce listings, communicates with buyers and responds to order requests |
| Buyer | Eligible agricultural buyer; searches listings and submits order requests |
| Administrator | Reviews accounts and oversees authorized marketplace records |

Supplier and Driver are not initial MVP roles. Individual consumers seeking small quantities are outside the target buyer group.

## MVP scope

**Included:** registration and login; user roles and account approval; farmer listings; buyer browse/search/filter; order requests and status; messaging with click-to-call fallback; notifications; market-price information and basic comparison when data are sufficient; manual transport details; administrator oversight; selected offline drafts/cache; English, Amharic and Afaan Oromo.

**Deferred:** supplier workflows; driver accounts and assignment; automated dispatch; live GPS; integrated/platform-managed payments; ratings; full analytics and predictive forecasting; small-quantity consumer sales.

## Operating rules

- Requested quantity must satisfy the applicable platform/product minimum and the farmer's minimum, and must not exceed the available listing quantity. There is no universal bulk threshold.
- An order request is not a completed sale until the farmer responds and the parties agree on terms.
- Payment is arranged and settled directly between farmer and buyer. OmishGo does not process, hold or guarantee payment.
- Farmers use the platform free. Buyers pay a service fee; amount and collection method are TBD.
- Transport is arranged manually by the parties. The MVP does not assign drivers or provide live tracking.
- Distinguish market-observed prices, farmer listing/asking prices and successfully completed-order prices.
- Capture product, price, price type, source, date, location/market and unit context. The chapters qualify some fields as available-dependent; see the source reconciliation note in [business rules](docs/requirements/business-rules.md).
- Selected offline drafts and cached information may be stored locally. A draft is not published or final until the server confirms synchronization.

## Team

| Member | Role | Responsibility |
|---|---|---|
| Bilisuma Ereso | Project Leader and Product Lead | Coordination, product direction, requirements priority, mobile/frontend and web administration |
| Abinu Mathewos | Technical and Backend Lead | Backend, REST API, technical decisions, database and integration |
| Eyob Beneberu | UI/UX Designer | Interface design, prototypes, usability, accessibility and consistency |
| Rabira Asfaw | Cybersecurity and Backend Developer | Backend support, authentication, application security and data protection |
| Biniyam Mitiku | Documentation and Reporting Officer | Documentation, reports, meeting/progress records, coordination and frontend support |
| Alazar Dawit | Research and Requirements Coordination Officer | Research preparation, planned interviews, stakeholder information, requirements and feedback coordination |

GitHub usernames are not confirmed. Folder-owner rules in [.github/CODEOWNERS](.github/CODEOWNERS) are commented placeholders until verified usernames are supplied.

## Technology stack

| Area | Technology |
|---|---|
| Farmer and buyer mobile app | React Native, Expo |
| Administrator web app | React |
| API | Node.js, Express, REST |
| Database | MongoDB Atlas |
| Authentication | JWT, bcrypt, role-based access |
| Images | Cloudinary |
| Offline | AsyncStorage for selected drafts and cached information |
| Internationalization | JSON language resources: English, Amharic, Afaan Oromo |
| Tools | Postman, Git, GitHub |
| Deployment tooling | Render, Vercel, Expo tooling |

## Repository structure

```text
.
├── .github/                 # CODEOWNERS, PR template, issue templates
├── docs/
│   ├── chapters/            # Approved source .docx chapters
│   ├── design/              # Draft architecture, conceptual model, API and UI guidance
│   ├── project/             # Overview, scope, team, risks, WBS and roadmap
│   ├── requirements/        # FRs, NFRs, business rules, use cases and traceability
│   ├── research/            # Interview guide, observation checklist and findings
│   └── testing/             # MVP test plan
├── mobile/                  # React Native / Expo client documentation
├── prototypes/              # Planned self-contained HTML prototypes; not built yet
├── server/                  # Node.js / Express API documentation and env template
└── web/                     # React administrator client documentation
```

## Getting started

This commit prepares the repository for team development. It does not contain application code, dependency manifests, runnable commands or completed prototypes.

1. Clone the repository:
   ```bash
   git clone https://github.com/BilisumaEresso/OM-IP.git
   cd OM-IP
   ```
2. Read [docs/README.md](docs/README.md), [scope](docs/project/scope.md), [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and [SECURITY.md](SECURITY.md).
3. Keep the approved chapters in [docs/chapters/](docs/chapters/README.md). They are the academic source of truth.
4. Create a focused branch using `feat/`, `fix/`, `docs/` or `proto/`. Do not work directly on `main`.
5. Open a pull request and request at least one independent reviewer.

## Important project constraints

- Preserve source requirement IDs: FR-01–FR-18, NFR-01–NFR-12, BR-01–BR-16 and UC-01–UC-08.
- Do not invent research findings, dates, partners, usernames, requirements or test results.
- API and data-model documents are drafts; Chapter Three's conceptual classes do not prescribe MongoDB collections or REST endpoints.
- Never commit secrets, real `.env` files, personal contact details or interview participant data.
- Use synthetic data in tests and prototypes.
- Design for lower-end Android devices and unreliable connectivity. Long Amharic and Afaan Oromo labels must wrap. Translation text requires competent-speaker review.
