# Contributing

This is a shared university software project. Build a coherent, working PWA product in small, reviewable increments. Tie changes to approved requirements and keep them within MVP scope.

## Before starting

1. Read README.md, AGENTS.md and the relevant documents under docs/.
2. Read Chapters One, Two and Three under docs/chapters/. They are the academic source of truth.
3. Read the [Semester Submission Plan](docs/project/semester-submission.md) and confirm the agreed implementation mapping.
4. Identify the original FR/NFR/BR/UC IDs. Do not create substitute IDs.
5. Check open issues and pull requests for overlapping work.
6. Raise a scope question before implementing an unapproved capability.

## Workspace ownership

| Workspace | Purpose | Lead direction |
|---|---|---|
| `web/` | Farmer and Buyer user-facing PWA | Bilisuma Ereso; Biniyam Mitiku supports frontend |
| `admin-web/` | Administrator web workspace | Bilisuma Ereso; Biniyam Mitiku and Eyob Beneberu support |
| `server/` | Shared API, database integration and backend | Abinu Mathewos; Rabira Asfaw supports backend/security |
| `mobile/` | Future native-client reference; not the current submission | No current semester implementation planned |

These are working ownership directions derived from the team roles and WBS. Keep CODEOWNERS inactive until actual GitHub usernames are verified.

## Branches

- `main` is the stable integration branch. The repository owner must enable GitHub branch protection for it; until verified, treat it as protected by team policy and never push directly.
- Use these prefixes:
  - `feat/<short-description>` — product features.
  - `fix/<short-description>` — defect fixes.
  - `docs/<short-description>` — documentation.
  - `proto/<short-description>` — end-to-end PWA prototype/workflow increments that demonstrate real connected behavior, not isolated HTML mockups.
- Keep branches focused. Do not force-push shared branches.

## Commits

Use a short imperative subject with a type prefix:

- `feat: add farmer listing workflow`
- `fix: validate requested quantity against availability`
- `docs: clarify PWA semester deliverable`
- `proto: connect buyer search to listings API`
- `chore: configure frontend workspace`

Keep commits logically grouped. Do not include secrets, personal data, generated build output or unrelated formatting changes.

## Pull requests and review

- Open a pull request from the working branch into `main`.
- Include context, linked issue(s), affected requirement IDs, implementation summary and verification performed.
- Request at least **one reviewer** who is not the author.
- Do not approve your own pull request or merge while required review is outstanding.
- Address review comments or explain why a requested change is not appropriate.
- Use a draft pull request when work is not ready for review.
- Remove personal data and credentials from screenshots, logs and recordings.
- For PWA changes, include mobile and desktop screenshots where useful and document tested browser/device behavior.

## Definition of done

- [ ] Within approved MVP scope and consistent with source chapters or documented advisor-approved adaptation.
- [ ] Original requirement IDs are preserved and traceability is updated.
- [ ] User-facing changes are in `web/`; Administrator-only changes are in `admin-web/`; shared rules live on the server.
- [ ] Server-side authorization and validation protect all restricted actions.
- [ ] Requested quantity meets platform/product minimum and Farmer minimum, and does not exceed availability.
- [ ] An order request is not represented as a completed sale.
- [ ] Market-observed, asking and completed-order prices remain distinct.
- [ ] An offline draft is not shown as published without server confirmation.
- [ ] Payment wording does not imply platform processing, holding or guaranteeing funds.
- [ ] Transport wording does not imply automated driver assignment or live tracking.
- [ ] PWA installability, offline/cache behavior and HTTPS assumptions are tested/documented where applicable.
- [ ] Long translated labels wrap; lower-end Android impact is considered.
- [ ] Tests or manual checks and actual results are recorded.
- [ ] No secrets, real .env files, phone numbers, email addresses or interview participant data are included.
- [ ] At least one independent review is complete.

## Documentation and PWA work

- Cite the source chapter and section/page where available.
- Use TBD rather than inventing facts or decisions.
- Build functional PWA flows connected to the backend when product work is requested. Do not substitute a standalone HTML mockup for the project deliverable.
- Do not describe planned, in-progress or untested behavior as implemented or verified.
