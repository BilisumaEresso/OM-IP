<div align="center">
  <img src="./assets/omishgo-banner.svg" width="100%" alt="OmishGo — agricultural marketplace, market price analysis and transport coordination" />

  <p><strong>A mobile-first agricultural marketplace, delivered as a Progressive Web App.</strong></p>
  <p>Connecting produce, market information and agricultural trade.</p>

  <p>
    <a href="https://github.com/BilisumaEresso/OM-IP/stargazers"><img src="https://img.shields.io/github/stars/BilisumaEresso/OM-IP?style=for-the-badge&color=166534&label=STARS" alt="GitHub stars" /></a>
    <a href="https://github.com/BilisumaEresso/OM-IP/commits/main"><img src="https://img.shields.io/github/last-commit/BilisumaEresso/OM-IP?style=for-the-badge&color=1D4ED8&label=LAST%20UPDATE" alt="Last commit" /></a>
    <img src="https://img.shields.io/badge/DELIVERABLE-PWA-166534?style=for-the-badge" alt="PWA semester deliverable" />
    <img src="https://img.shields.io/badge/METHOD-Prototyping%20Model-1D4ED8?style=for-the-badge" alt="Prototyping Model" />
  </p>

  <p>
    <a href="#overview">Overview</a> ·
    <a href="#the-working-pwa-deliverable">PWA deliverable</a> ·
    <a href="#how-it-works">How it works</a> ·
    <a href="#mvp-scope">MVP scope</a> ·
    <a href="#technology">Technology</a> ·
    <a href="#documentation">Documentation</a> ·
    <a href="#team">Team</a>
  </p>
</div>

---

## 🌱 Overview

**OmishGo** is an Addis Ababa University Industrial Project I focused on improving how farmers and eligible agricultural buyers discover produce, exchange trading information, and coordinate orders and transport.

For this semester, the team is building a **working, simplified Progressive Web App (PWA)** rather than a set of disconnected HTML screen mockups. It has two web experiences backed by one shared API:

- **User web — `web/`:** the Farmer and Buyer marketplace, designed mobile-first and installable as a PWA.
- **Admin web — `admin-web/`:** the Administrator workspace for account approval and marketplace oversight.
- **Shared backend — `server/`:** authentication, role checks, business rules, application services and persistent data.

> **Project status:** This is a student group project using the Prototyping Model. MVP development has recently begun. The working PWA is the intended semester submission; it is not yet an operational marketplace. No confirmed pilot or deployment site exists.

<table>
  <tr>
    <td align="center" width="25%">
      <h2>03</h2>
      <strong>Core actors</strong><br />
      <sub>Farmer · Buyer · Admin</sub>
    </td>
    <td align="center" width="25%">
      <h2>02</h2>
      <strong>Web experiences</strong><br />
      <sub>User PWA · Admin web</sub>
    </td>
    <td align="center" width="25%">
      <h2>03</h2>
      <strong>Languages</strong><br />
      <sub>English · Amharic · Afaan Oromo</sub>
    </td>
    <td align="center" width="25%">
      <h2>03</h2>
      <strong>Price categories</strong><br />
      <sub>Observed · Asking · Completed</sub>
    </td>
  </tr>
</table>

## 🎯 The opportunity

Agricultural trading involves more than finding a buyer. Farmers and buyers need to exchange reliable information about product, quantity, quality, location, availability, price and delivery. These details can be spread across calls, market visits, personal contacts, traders, brokers, cooperatives and other networks.

The project's preliminary business-area analysis describes recurring challenges around product discovery, fragmented price information, repeated communication, shared transaction details and manual transport coordination. Those observations are qualitative; they are not a statistical survey and do not imply that every market participant faces the same experience.

OmishGo aims to make relevant information easier to find and discuss while recognizing the role existing market participants and intermediaries can play.

## 🖥️ The working PWA deliverable

The semester submission is a **functional, simplified web application** that demonstrates the core OmishGo marketplace and administration workflows. It must go beyond static mockups: users should be able to complete the implemented flows, data should be handled by the shared backend, and role permissions and business rules should be enforced.

| Application | Directory | Users | Main responsibility |
|---|---|---|---|
| User web PWA | [`web/`](web/README.md) | Farmer and Buyer | Marketplace, listings, communication, order requests and market information |
| Admin web | [`admin-web/`](admin-web/README.md) | Administrator | Account approval and authorized marketplace oversight |
| Shared API | [`server/`](server/README.md) | Both clients | Authentication, authorization, validation and persistent data |

### PWA expectations

- Responsive, mobile-first experience for Farmers and Buyers, especially on lower-end Android phones.
- Installable PWA behavior with a web app manifest and service worker.
- Selected offline drafts/cache where specified; offline data must not appear published until the server confirms it.
- User and administrator experiences connected to the same backend and data model.
- Clear loading, empty, validation, success, error and offline states.
- English, Amharic and Afaan Oromo layouts, with long labels wrapping correctly.

**Implementation note:** Chapter One originally identifies React Native/Expo for the Farmer/Buyer mobile client. The current semester delivery direction uses a PWA instead of a separate native mobile application. This is an implementation adaptation to be confirmed with the advisor; it does not change the three actors or the approved business rules. See [Semester Submission Plan](docs/project/semester-submission.md).

## 🤝 How it works

The intended workflow connects the three primary actors. This is the planned product flow, not a claim that all functions have been implemented.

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

The platform records information needed to support the process. Farmers and buyers remain responsible for agreeing on the trade, settling payment directly and arranging transport.

## 👥 The three MVP actors

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>🌾 Farmer</h3>
      <p>Offers agricultural produce for bulk sale.</p>
      <ul>
        <li>Creates and manages own listings</li>
        <li>Sets a farmer-level minimum quantity</li>
        <li>Communicates with buyers</li>
        <li>Reviews and responds to order requests</li>
      </ul>
    </td>
    <td width="33%" valign="top">
      <h3>🛒 Buyer</h3>
      <p>An eligible agricultural purchaser, such as a wholesaler, retailer, restaurant or institutional kitchen.</p>
      <ul>
        <li>Browses and searches produce</li>
        <li>Filters by relevant listing details</li>
        <li>Contacts farmers</li>
        <li>Submits and tracks order requests</li>
      </ul>
    </td>
    <td width="33%" valign="top">
      <h3>🛡️ Administrator</h3>
      <p>Oversees authorized platform records and account access.</p>
      <ul>
        <li>Reviews and approves accounts</li>
        <li>Oversees user and listing records</li>
        <li>Manages authorized marketplace records</li>
        <li>Supports platform administration</li>
      </ul>
    </td>
  </tr>
</table>

Cooperatives, farmers' unions, transport providers and agricultural development agents are stakeholders in the wider agricultural environment. They are not separate system actors in the initial MVP because dedicated account workflows are not defined in the current requirements.

## 🚀 MVP scope

### Included in the initial version

| Capability | What it covers |
|---|---|
| 🔐 Accounts | Registration, login, profiles, roles and administrator account review |
| 🥬 Produce listings | Farmer-created listings with product, quantity, unit, asking price, location and relevant details |
| 🔎 Marketplace discovery | Buyer browsing, search, filters and listing details |
| 📩 Communication | Farmer–buyer messaging and click-to-call fallback where included |
| 📦 Order requests | Requested quantity, farmer response, agreed details and order status |
| 🔔 Notifications | Relevant account, listing, message and order events |
| 📊 Market information | Distinct price records and basic comparison when sufficient data exists |
| 🚚 Transport details | Manually coordinated pickup, destination and related information |
| 🌐 Localization | English, Amharic and Afaan Oromo |
| 📱 Selected offline support | Local drafts and cached information with server-confirmed synchronization |

### Reserved for later versions

- Supplier accounts and agricultural-input supplier workflows.
- Driver accounts, driver assignment and automated dispatch.
- Live GPS tracking.
- Integrated or platform-managed payments.
- Ratings and reviews.
- Full analytics dashboards and predictive forecasting.
- Small-quantity consumer purchasing.

## ⚖️ Marketplace rules that shape the product

> These are core business constraints, not optional interface details.

| Rule | How OmishGo treats it |
|---|---|
| **Quantity eligibility** | A requested quantity must meet the applicable product/platform minimum **and** the farmer's minimum. It must not exceed current availability. |
| **No universal bulk threshold** | Minimum quantities can vary by product and farmer. A single fixed threshold must not be assumed. |
| **Request ≠ completed sale** | An order request is not a completed sale until the farmer responds and both parties agree on the terms. |
| **Direct payment** | Farmer and buyer arrange and settle payment outside OmishGo. The platform does not process, hold or guarantee funds. |
| **Manual transport** | The parties coordinate transport themselves. The MVP does not assign drivers or provide live tracking. |
| **Distinct price types** | Market-observed, farmer asking/listing, and successfully completed-order prices must remain separate. |
| **Price context** | Keep product, price, price type, source, date, location/market and unit context where available. Do not invent missing data or show comparisons when records are insufficient. |
| **Offline publication** | A local draft is not published or final until synchronization is confirmed by the server. |

Farmers use the platform free of charge. Buyers are expected to pay a service fee; the amount and collection method are still **TBD**.

## 🎨 Product experience principles

- **Farmer experience:** forest-green visual direction.
- **Buyer experience:** trust-blue visual direction.
- **Shared navigation:** dark navy floating pill tab bar.
- **Readable interaction:** large touch targets, limited text, meaningful icons and clear numeric presentation.
- **Currency:** display as `amount ETB`.
- **Localization:** long Amharic and Afaan Oromo labels must wrap instead of clipping.
- **Translation quality:** language resources require review by competent speakers.
- **Device constraints:** prioritize lower-end Android phones and intermittent connectivity.
- **State clarity:** distinguish local drafts, pending synchronization, server-confirmed listings, order requests and agreed order details.

See [UI guidelines](docs/design/ui-guidelines.md).

## 🧰 Technology

The semester implementation uses two React web clients and one shared backend. The exact PWA tooling and browser-storage mechanism remain implementation decisions.

<p><strong>User web PWA and admin web</strong></p>
<p>
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Progressive_Web_App-166534?style=flat-square" alt="Progressive Web App" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
</p>

<p><strong>Backend and data</strong></p>
<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/REST_API-334155?style=flat-square" alt="REST API" />
  <img src="https://img.shields.io/badge/MongoDB_Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
</p>

<p><strong>Authentication and media</strong></p>
<p>
  <img src="https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/bcrypt-64748B?style=flat-square" alt="bcrypt" />
  <img src="https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white" alt="Cloudinary" />
</p>

<p><strong>Localization, testing and delivery</strong></p>
<p>
  <img src="https://img.shields.io/badge/JSON_i18n-111827?style=flat-square&logo=json&logoColor=white" alt="JSON i18n" />
  <img src="https://img.shields.io/badge/Postman-FF6C37?style=flat-square&logo=postman&logoColor=white" alt="Postman" />
  <img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white" alt="Git" />
  <img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub" />
  <img src="https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=111827" alt="Render" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
</p>

**Academic stack note:** Chapter One specifies React Native/Expo for the Farmer/Buyer mobile application. The PWA-only semester delivery is a proposed implementation adaptation; confirm it with the advisor before treating the academic chapter as amended. The native client is retained as a future option in [`mobile/`](mobile/README.md), not as a current semester deliverable.

## 🗺️ Development roadmap

The project follows the **Prototyping Model**. Its five stages are iterative and may repeat when testing or feedback identifies a need for refinement.

| Phase | Focus | Expected deliverable |
|---|---|---|
| **01 · Initiation and requirements** | Review project documents, identify user needs, arrange planned interviews and define scope | Initial requirements and prioritized scope |
| **02 · Analysis and design** | User flows, interface prototypes, architecture, database structure and security considerations | UI/UX designs and approved design boundaries |
| **03 · Core development** | Authentication, listings, buyer search, communication, account approval and supporting functions | Working PWA user experience, admin web and shared backend for the semester submission |
| **04 · Integration and testing** | Integrate clients and APIs, check functionality, conduct walkthroughs where possible and refine defects | Integrated working PWA, test notes, issue list and refined build |
| **05 · Documentation and presentation** | Prepare technical/user documentation, summarize the project and prepare the final demonstration | Documentation, presentation materials and handover notes |

Phase names follow Chapter One. The PWA delivery mapping is documented separately in the [Semester Submission Plan](docs/project/semester-submission.md).

## 📚 Documentation

| Area | Documents |
|---|---|
| Project | [Overview](docs/project/overview.md) · [Scope](docs/project/scope.md) · [Semester submission plan](docs/project/semester-submission.md) · [Team](docs/project/team.md) · [Risks](docs/project/risks.md) · [WBS](docs/project/wbs.md) · [Roadmap](docs/project/roadmap.md) |
| Requirements | [Functional](docs/requirements/functional.md) · [Non-functional](docs/requirements/non-functional.md) · [Business rules](docs/requirements/business-rules.md) · [Use cases](docs/requirements/use-cases.md) · [Traceability](docs/requirements/traceability.md) |
| Design | [Architecture](docs/design/architecture.md) · [Conceptual data model](docs/design/data-model.md) · [API draft](docs/design/api.md) · [UI guidelines](docs/design/ui-guidelines.md) |
| Research | [Interview guide](docs/research/interview-guide.md) · [Observation checklist](docs/research/observation-checklist.md) · [Findings](docs/research/findings.md) |
| Quality | [Test plan](docs/testing/test-plan.md) |

The API and data-model documents are **drafts**. Chapter Three defines conceptual classes and relationships; it does not prescribe MongoDB collections or REST endpoints.

### Research and stakeholder engagement

Meki is a confirmed location for requirements-gathering engagement: the farmers' union and agricultural cooperatives have agreed to participate. Planned structured interviews and direct observations have not yet been completed. Chapter Two also describes preliminary informal phone conversations used for qualitative business-area analysis; those are not a structured survey. Koka remains a potential location only. Neither location is a confirmed pilot or deployment site.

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

The repository is being organized for implementation of the working PWA deliverable. Application code and dependency manifests have not yet been initialized.

```bash
git clone https://github.com/BilisumaEresso/OM-IP.git
cd OM-IP
```

Project workspaces:

- `web/` — Farmer/Buyer user-facing PWA.
- `admin-web/` — Administrator web workspace.
- `server/` — shared Node.js/Express API.
- `mobile/` — future native-client reference; not part of this semester's PWA submission.

Read the [documentation index](docs/README.md), [Semester Submission Plan](docs/project/semester-submission.md), [contribution guidelines](CONTRIBUTING.md), [AI assistant guidance](AGENTS.md) and [security policy](SECURITY.md) before starting implementation. Each workspace README will be expanded with exact setup commands when its app scaffold is initialized.

## 🤝 Contributing

Use focused branches and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md) for branch naming, commit style, reviews and the definition of done. The `proto/` branch prefix is retained for work on the functional PWA prototype; it does not mean building isolated static HTML mockups.

## 🔐 Security and data

- Never commit API keys, tokens, passwords or real `.env` files.
- Keep all values in `server/.env.example` blank.
- Do not store phone numbers, email addresses or interview-participant personal data in this repository.
- Use synthetic data in development and tests.
- Read [SECURITY.md](SECURITY.md) before adding credentials, user data or research material.

---

<div align="center">
  <h3>Better connections. Clearer information. More coordinated trade.</h3>
  <p><strong>OmishGo · Industrial Project I · Addis Ababa University</strong></p>
  <sub>Built collaboratively by the OmishGo student project team.</sub>
  <br /><br />
  <a href="https://github.com/BilisumaEresso/OM-IP/issues">Questions or suggestions? Open an issue ↗</a>
</div>
