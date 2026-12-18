<div align="center">
  <img src="./assets/omishgo-banner.svg" width="100%" alt="OmishGo — agricultural marketplace, market price analysis and transport coordination" />
  <p><strong>A mobile and web platform for agricultural marketplace, market price analysis, and transport coordination.</strong></p>
  <p>Connecting produce, market information and agricultural trade.</p>
  <p>
    <a href="https://github.com/BilisumaEresso/OM-IP/stargazers"><img src="https://img.shields.io/github/stars/BilisumaEresso/OM-IP?style=for-the-badge&color=166534&label=STARS" alt="GitHub stars" /></a>
    <a href="https://github.com/BilisumaEresso/OM-IP/commits/main"><img src="https://img.shields.io/github/last-commit/BilisumaEresso/OM-IP?style=for-the-badge&color=1D4ED8&label=LAST%20UPDATE" alt="Last commit" /></a>
    <img src="https://img.shields.io/badge/SEMESTER%20DELIVERABLE-Working%20Prototypes-166534?style=for-the-badge" alt="Working prototypes" />
    <img src="https://img.shields.io/badge/METHOD-Prototyping%20Model-1D4ED8?style=for-the-badge" alt="Prototyping Model" />
  </p>
  <p>
    <a href="#overview">Overview</a> ·
    <a href="#semester-submission">Semester prototypes</a> ·
    <a href="#production-project-structure">Production structure</a> ·
    <a href="#mvp-scope">MVP scope</a> ·
    <a href="#technology">Technology</a> ·
    <a href="#team">Team</a>
  </p>
</div>

---

## 🌱 Overview

**OmishGo** is an Addis Ababa University Industrial Project I focused on improving how farmers and eligible agricultural buyers discover produce, exchange trading information, and coordinate orders and transport.

The complete project includes a Farmer/Buyer mobile application, a user-facing website, an Administrator web platform and a shared backend. The project follows the **Prototyping Model**.

> **Current semester:** the team is preparing two working, demonstrable prototype projects: an English-only mobile-first PWA for Farmers and Buyers, and an English-only Administrator web prototype. These are the semester submission artifacts. They are separate from the production application workspaces at the repository root. Amharic and Afaan Oromo localization (`FR-17`, `NFR-02`) remain in the approved MVP/production scope and are deferred to next semester.

## 🎓 Semester submission: working prototypes

This semester's deliverable is a pair of **working software prototypes**, not a collection of static HTML screens.

| Prototype project | Directory | Primary users | Demonstration purpose |
|---|---|---|---|
| Mobile PWA prototype | [`prototypes/mobile/`](prototypes/mobile/README.md) | Farmer and Buyer | Demonstrate the core mobile marketplace workflows in an installable, responsive PWA |
| Admin web prototype | [`prototypes/admin-web/`](prototypes/admin-web/README.md) | Administrator | Demonstrate account review and authorized marketplace oversight in a working responsive web interface |

Each prototype is a separate project under `prototypes/`. It may have its own source code, dependencies, sample data and run instructions. Use synthetic demonstration data. The prototypes should be interactive and demonstrable, with the key workflows functioning within the prototype's defined scope.

The mobile PWA is a semester demonstration format; it does **not** replace the selected React Native/Expo production mobile application.

Read the [Semester Submission Plan](docs/project/semester-submission.md) for deliverable boundaries, acceptance criteria and open decisions.

## 🏗️ Production project structure

The root-level application folders are the **production workspaces**, intended for the next semester. Keep semester prototype implementation inside `prototypes/`.

| Directory | Production purpose | Planned stack |
|---|---|---|
| [`mobile/`](mobile/README.md) | Farmer and Buyer native mobile application | React Native, Expo |
| [`web/`](web/README.md) | Farmer and Buyer user-facing website | React |
| [`admin-web/`](admin-web/README.md) | Administrator web platform | React |
| [`server/`](server/README.md) | Shared production API and backend | Node.js, Express, MongoDB Atlas |

`web/` is for regular users. The administrator interface belongs in `admin-web/`. The native mobile application belongs in `mobile/`.

These production workspaces currently contain planning/readme files only. Production implementation is reserved for the next semester and must not be confused with the current working prototypes.

## 🎯 The opportunity

Agricultural trading involves more than finding a buyer. Farmers and buyers need to exchange reliable information about product, quantity, quality, location, availability, price and delivery. These details can be spread across calls, market visits, personal contacts, traders, brokers, cooperatives and other networks.

OmishGo aims to make relevant information easier to find and discuss while recognizing the role existing market participants and intermediaries can play. The project's preliminary business-area analysis is qualitative; it is not a statistical survey.

## 🤝 How the platform is intended to work

```mermaid
flowchart LR
    F["🌾 Farmer"] -->|"Creates / updates"| L["Produce listing"]
    B["🛒 Eligible buyer"] -->|"Searches and filters"| L
    L -->|"Details and availability"| B
    B -->|"Inquiry / order request"| C["Communication"]
    C -->|"Farmer reviews and responds"| O["Order details and status"]
    O --> P["Direct payment between parties"]
    O --> T["Manually arranged transport"]
    R["Market-price records"] --> I["Basic price information"]
    I --> B
    I --> F
    A["Administrator"] -->|"Approves accounts and oversees records"| L
```

The platform records information that helps the parties coordinate. Farmers and buyers remain responsible for agreeing on the trade, settling payment directly and arranging transport.

## 👥 The three MVP actors

| Actor | Main responsibilities |
|---|---|
| 🌾 **Farmer** | Creates and manages own produce listings, sets a minimum quantity, communicates with buyers and responds to order requests |
| 🛒 **Buyer** | An eligible bulk agricultural purchaser who browses, searches and filters listings, contacts farmers and submits order requests |
| 🛡️ **Administrator** | Reviews accounts and oversees authorized user, listing, order and market-price records |

Cooperatives, farmers' unions, transport providers and agricultural development agents are stakeholders in the wider agricultural environment. They are not separate system actors in the initial MVP because dedicated account workflows are not defined.

## 🚀 MVP scope

**Included:** registration and login; account review/approval; Farmer listings; Buyer browse/search/filter; order requests and status; messaging with click-to-call fallback; notifications; market-price information and basic comparison when data are sufficient; manual transport details; Administrator oversight; selected offline support; English, Amharic and Afaan Oromo.

**Later versions / excluded from initial MVP:** Supplier and Driver roles; driver assignment; live GPS; integrated/platform-managed payments; ratings; full analytics and predictive forecasting; small-quantity consumer sales.

## ⚖️ Core marketplace rules

| Rule | OmishGo behavior |
|---|---|
| Quantity eligibility | The requested quantity must meet both the applicable product/platform minimum and the farmer's minimum, and must not exceed current availability. |
| No universal threshold | Minimum quantities vary by product and farmer; do not assume one fixed bulk threshold. |
| Request is not sale | An order request is not a completed sale until the farmer responds and both parties agree on terms. |
| Direct payment | Farmer and Buyer arrange and settle payment outside OmishGo. The platform does not process, hold or guarantee payment. |
| Manual transport | The parties coordinate transport themselves. No driver assignment or live tracking in the MVP. |
| Separate price types | Market-observed, farmer asking/listing, and successfully completed-order prices remain distinct. |
| Price context | Preserve product, price, price type, source, date, location/market and unit information where available. Do not invent missing details or show unsupported comparisons. |
| Offline drafts | Local drafts are not published or final until server confirmation. |

Farmers use the platform free. Buyers pay a service fee; its amount and collection method are TBD.

## 🎨 Product experience

- Farmer experience: forest green (`#1B5E20`).
- Buyer experience: trust blue (`#1565C0`).
- Shared mobile navigation: white docked bottom tab bar (aligned with the approved Figma design baseline).
- Large touch targets (`>= 44px`), limited text, meaningful icons and clear numeric presentation.
- Currency shown as `amount ETB` (e.g., `11,400 ETB`); standardized unit `Kuntal (100 kg)`.
- Current-semester prototypes are English-only; long Amharic and Afaan Oromo labels must wrap rather than clip when localization is introduced in next-semester production.
- Translations require review by competent speakers before production release.
- Design for lower-end Android devices and unreliable connectivity.

See [UI guidelines](docs/design/ui-guidelines.md).

## 🧰 Technology

### Production stack (root workspaces)

<p>
  <img src="https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React Native" />
  <img src="https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB_Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
</p>

JWT, bcrypt, Cloudinary, AsyncStorage, JSON translations, Postman, Git/GitHub, Render, Vercel and Expo tooling are also selected.

### Semester prototype stack

The mobile prototype uses PWA/web technology for the semester demonstration. The exact UI framework, build tooling and local demo-data approach for each prototype will be recorded in its own project README before implementation. Do not assume the semester prototypes are the production apps.

## 🗺️ Development approach

The project follows the Prototyping Model: requirements and design inform working prototypes; the team demonstrates and evaluates those prototypes; lessons then guide production development.

| Stage | Focus |
|---|---|
| 1 | Initiation and requirements |
| 2 | Analysis and design |
| 3 | Core development and working prototypes |
| 4 | Integration, testing and refinement |
| 5 | Documentation and presentation |

The stage names follow Chapter One. See [full roadmap](docs/project/roadmap.md) and the separate [semester submission plan](docs/project/semester-submission.md).

## 📚 Documentation

| Area | Documents |
|---|---|
| Project | [Overview](docs/project/overview.md) · [Scope](docs/project/scope.md) · [Semester submission](docs/project/semester-submission.md) · [Team](docs/project/team.md) · [Risks](docs/project/risks.md) · [WBS](docs/project/wbs.md) · [Roadmap](docs/project/roadmap.md) |
| Requirements | [Functional](docs/requirements/functional.md) · [Non-functional](docs/requirements/non-functional.md) · [Business rules](docs/requirements/business-rules.md) · [Use cases](docs/requirements/use-cases.md) · [Traceability](docs/requirements/traceability.md) |
| Design | [Architecture](docs/design/architecture.md) · [Conceptual data model](docs/design/data-model.md) · [API draft](docs/design/api.md) · [UI guidelines](docs/design/ui-guidelines.md) |
| Research | [Interview guide](docs/research/interview-guide.md) · [Observation checklist](docs/research/observation-checklist.md) · [Findings](docs/research/findings.md) |
| Testing | [Test plan](docs/testing/test-plan.md) |

## 🧑‍🤝‍🧑 Team

Industrial Project I · School of Information Science · College of Natural and Computational Sciences · Addis Ababa University

| Team member | Role |
|---|---|
| **Bilisuma Ereso** | Project Leader and Product Lead |
| **Abinu Mathewos** | Technical and Backend Lead |
| **Eyob Beneberu** | UI/UX Designer |
| **Rabira Asfaw** | Cybersecurity and Backend Developer |
| **Biniyam Mitiku** | Documentation and Reporting Officer |
| **Alazar Dawit** | Research and Requirements Coordination Officer |

**Advisor:** Lemlem H.

## 🛠️ Getting started

Clone the repository:

```bash
git clone https://github.com/BilisumaEresso/OM-IP.git
cd OM-IP
```

For this semester, start with [`prototypes/README.md`](prototypes/README.md) and the two prototype project guides. The root-level production workspaces are reserved for next semester.

Review [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and [SECURITY.md](SECURITY.md) before making changes.

## 🔐 Security and data

- Never commit API keys, tokens, passwords or real `.env` files.
- Keep all values in `server/.env.example` blank.
- Do not store phone numbers, email addresses or interview-participant personal data in this repository.
- Use synthetic data for prototype demonstrations and tests.
- Do not imply the semester prototypes are a live marketplace or process real payments.

---

<div align="center">
  <h3>Better connections. Clearer information. More coordinated trade.</h3>
  <p><strong>OmishGo · Industrial Project I · Addis Ababa University</strong></p>
  <sub>Built collaboratively by the OmishGo student project team.</sub>
  <br /><br />
  <a href="https://github.com/BilisumaEresso/OM-IP/issues">Questions or suggestions? Open an issue ↗</a>
</div>
