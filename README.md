# OmishGo

**A Mobile and Web Platform for Agricultural Marketplace, Market Price Analysis, and Transport Coordination**

Industrial Project I · School of Information Science · College of Natural and Computational Sciences · Addis Ababa University

| Project detail | Current position |
|---|---|
| Advisor | Lemlem H. |
| Project stage | MVP development has recently begun |
| Development method | Prototyping Model |
| Institutional status | Student group project; no commissioned company, confirmed institutional partner, or confirmed pilot site |
| Requirements-gathering contacts | Meki farmers' union and cooperatives agreed to participate; interviews have not yet been conducted. Koka is unconfirmed. |

> **Documentation source status:** Chapter One, Chapter Two, and Chapter Three were not available in the files attached to this repository-setup request. This initial scaffold therefore uses only the facts and rules in the project brief. Requirement wording, the five roadmap phase names, WBS codes and allocations, and conceptual-class attributes remain marked **TBD** until copied and checked against the chapters. Do not infer them.

## Purpose

OmishGo is an academic MVP intended to connect farmers and eligible bulk buyers, provide basic market-price information, and support manual transport coordination. The current scope is deliberately limited to the three actors below.

- **Farmer:** registers, creates produce listings, responds to buyers, and reviews order requests.
- **Buyer:** registers, browses and filters listings, and submits order requests.
- **Administrator:** approves accounts, oversees platform activity, and manages records within the MVP scope.

## MVP boundaries

**Included:** registration and login; administrator account approval; farmer listings; buyer browsing, search and filters; order requests; messaging with click-to-call fallback; notifications; market-price records and basic comparison; manually entered transport details; administrator oversight; selected offline support; English, Amharic and Afaan Oromo.

**Excluded from the MVP:** integrated payments; supplier and driver roles; driver assignment; live GPS; ratings; full analytics or forecasting; and small-quantity consumer sales.

### Operating rules

- An order quantity must satisfy both the platform minimum and the farmer's minimum, and must not exceed the available quantity. There is no universal bulk threshold.
- An order request is not a completed sale.
- Buyer and farmer settle payment directly. OmishGo does not process, hold, or guarantee payments.
- Farmers use the platform free. Buyers pay a service fee; its amount and collection method are **TBD**.
- Transport is arranged manually by the parties.
- Keep market-observed prices, asking prices, and completed-order prices as separate record types. Every price record retains its source, date, location, product, and unit.
- An offline draft is not published until the server confirms publication.

## Team

| Member | Project responsibility |
|---|---|
| Bilisuma Ereso | Project Leader and Product Lead; coordination, requirements priority, mobile/frontend, web admin |
| Abinu Mathewos | Technical and Backend Lead; API, database, architecture, integration |
| Eyob Beneberu | UI/UX Designer; design, prototypes, usability |
| Rabira Asfaw | Cybersecurity and Backend Developer; authentication, security, data protection |
| Biniyam Mitiku | Documentation and Reporting Officer; reports, records, frontend support |
| Alazar Dawit | Research and Requirements Coordination; interviews, stakeholder feedback, requirements |

GitHub usernames are not yet confirmed. See [CODEOWNERS](.github/CODEOWNERS); its example rules are intentionally commented out.

## Technology stack

| Area | Selected technology |
|---|---|
| Farmer and buyer mobile app | React Native, Expo |
| Administrator web app | React |
| API | Node.js, Express, REST |
| Database | MongoDB Atlas |
| Authentication | JWT, bcrypt, role-based access |
| Images | Cloudinary |
| Offline support | AsyncStorage for drafts and cache |
| Internationalization | JSON translation files: English, Amharic, Afaan Oromo |
| Tools | Postman, Git, GitHub |
| Deployment | Render, Vercel, Expo tooling |

The repository currently contains project documentation and development-process scaffolding only. There is no application implementation or executable test suite yet.

## Repository structure

```text
.
├── .github/                 # Pull request and issue templates; CODEOWNERS
├── docs/
│   ├── chapters/            # Source .docx chapters (to be added)
│   ├── design/              # Draft architecture, data model, API and UI guidance
│   ├── project/             # Overview, scope, team, risks, WBS and roadmap
│   ├── requirements/        # Functional, non-functional, rules, use cases, traceability
│   ├── research/            # Interview and observation instruments; findings
│   └── testing/             # MVP test plan
├── mobile/                  # Mobile application planning; no app code yet
├── prototypes/              # Prototype index and planned prototype folders
├── server/                  # API planning and blank environment template
└── web/                     # Administrator web planning; no app code yet
```

## Getting started

This repository is currently a documentation-first scaffold. There are no dependency manifests or runnable application commands yet.

1. Clone the repository:
   ```bash
   git clone https://github.com/BilisumaEresso/OM-IP.git
   cd OM-IP
   ```
2. Read [the documentation index](docs/README.md), [project scope](docs/project/scope.md), and [contribution rules](CONTRIBUTING.md).
3. Read the three approved project chapters when they are added under `docs/chapters/`. Resolve any documentation placeholders against those sources before implementing requirements.
4. Create a feature branch for each focused change. Do not commit directly to `main`.

## Key working agreements

- The three project chapters are authoritative when present. If sources disagree, record the conflict in a decision or issue; do not silently choose.
- Keep application work within the approved MVP scope. Do not add integrated payments, driver assignment, live GPS, or excluded roles without an approved scope change.
- Never commit secrets, real credentials, `.env` files, phone numbers, email addresses, interview participant identities, or production personal data.
- Use synthetic sample data in prototypes and tests.
- Treat API and data-model documents as drafts, not fixed endpoint or collection specifications.
- Do not mark an offline listing as published before server confirmation.
- Ensure long Amharic and Afaan Oromo labels wrap. Have translations reviewed by competent speakers.
- Design for lower-end Android devices and limited connectivity.

## Project documents

Start at [docs/README.md](docs/README.md). Team workflow is in [CONTRIBUTING.md](CONTRIBUTING.md), AI-assistant constraints are in [AGENTS.md](AGENTS.md), and security handling is in [SECURITY.md](SECURITY.md).
