# Documentation Index

## Project

- [Overview](project/overview.md) — project identity and semester/production separation.
- [Scope](project/scope.md) — MVP boundaries, actors and constraints.
- [Semester submission plan](project/semester-submission.md) — current-semester working prototype deliverables and next-semester production boundary.
- [Team](project/team.md) — member responsibilities.
- [Risks](project/risks.md) — initial project risk register.
- [WBS](project/wbs.md) — Chapter One work packages, leads and supporting members.
- [Roadmap](project/roadmap.md) — five Prototyping Model phases from Chapter One.

## Requirements

| Document | Contents |
|---|---|
| [Functional](requirements/functional.md) | FR-01 to FR-18 from Chapter Two |
| [Non-functional](requirements/non-functional.md) | NFR-01 to NFR-12 from Chapter Two |
| [Business rules](requirements/business-rules.md) | BR-01 to BR-16 from Chapter Three |
| [Use cases](requirements/use-cases.md) | UC-01 to UC-08 from Chapter Three |
| [Traceability](requirements/traceability.md) | FR → UC → BR → conceptual class → owner → status |

## Design

- [Architecture](design/architecture.md) — DRAFT logical architecture, including prototype/production separation.
- [Data model](design/data-model.md) — DRAFT conceptual classes and Chapter Three attributes; not a MongoDB schema.
- [API](design/api.md) — DRAFT responsibilities and contract checklist; no endpoints fixed.
- [UI guidelines](design/ui-guidelines.md) — visual, localization, usability and mobile/PWA constraints.

## Current semester prototype projects

- [Mobile PWA prototype](../prototypes/mobile/README.md) — Farmer and Buyer.
- [Administrator web prototype](../prototypes/admin-web/README.md) — Administrator.
- [Prototype index](../prototypes/README.md).

## Next semester production workspaces

- [Mobile application](../mobile/README.md) — React Native/Expo.
- [User web application](../web/README.md) — React.
- [Administrator web application](../admin-web/README.md) — React.
- [Shared server](../server/README.md) — Node.js/Express and MongoDB Atlas.

## Research

- [Interview guide](research/interview-guide.md)
- [Observation checklist](research/observation-checklist.md)
- [Findings](research/findings.md) — intentionally empty until research is conducted.

Chapter Two describes preliminary informal phone conversations used in its qualitative business-area analysis. The planned stakeholder interviews and direct observation are not yet complete. Meki's farmers' union and cooperatives agreed to engage in requirements gathering; Koka remains unconfirmed.

## Testing

- [MVP test plan](testing/test-plan.md)

## Source chapters

The approved source files are indexed in [chapters/README.md](chapters/README.md). They are the academic source of truth. If semester prototype implementation differs from production technology selections, keep the adaptation documented without rewriting the chapters silently.
