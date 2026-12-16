# Contributing

OmishGo is a shared university software project. The current semester focuses on working prototypes; production applications are planned for the next semester. Keep the two stages separate.

## Before starting

1. Read README.md, AGENTS.md and relevant documents under docs/.
2. Read Chapters One, Two and Three under docs/chapters/. They are the academic source of truth.
3. Read [Semester Submission Plan](docs/project/semester-submission.md).
4. Identify the original FR/NFR/BR/UC IDs. Do not create substitute IDs.
5. Check open issues and pull requests to avoid overlapping work.

## Where work belongs

| Work | Directory | Stage |
|---|---|---|
| Farmer/Buyer mobile PWA prototype | `prototypes/mobile/` | Current semester |
| Administrator web prototype | `prototypes/admin-web/` | Current semester |
| Native Farmer/Buyer mobile app | `mobile/` | Next semester production |
| Farmer/Buyer user website | `web/` | Next semester production |
| Administrator web platform | `admin-web/` | Next semester production |
| Shared REST API/backend | `server/` | Next semester production |

Do not implement the semester prototype inside the root production folders.

## Branches

- `main` is the stable integration branch. The repository owner must enable GitHub branch protection for it; until verified, treat it as protected by team policy and never push directly.
- Use:
  - `feat/<short-description>` — product functionality.
  - `fix/<short-description>` — defect fixes.
  - `docs/<short-description>` — documentation.
  - `proto/<short-description>` — working prototype project functionality or refinements.
- Keep branches focused. Do not force-push shared branches.

## Commits

Use a short imperative subject with a type prefix:

- `feat: add farmer listing management`
- `fix: validate order quantity against availability`
- `docs: clarify semester prototype scope`
- `proto: implement buyer listing search flow`
- `chore: configure prototype workspace`

Keep commits logically grouped. Do not include secrets, personal data, generated build output or unrelated formatting changes.

## Pull requests and review

- Open a pull request from the working branch into `main`.
- Include context, linked issue(s), affected requirement IDs, implementation summary and verification performed.
- Request at least **one reviewer** who is not the author.
- Do not approve your own pull request or merge while required review is outstanding.
- Address review comments or explain why a requested change is not appropriate.
- Use a draft pull request when work is not ready for review.
- Remove personal data and credentials from screenshots, logs and recordings.
- Prototype PRs should include setup/run instructions and screenshots or a short demo recording where useful.

## Definition of done

- [ ] Change is in the correct stage/directory.
- [ ] Within approved MVP scope and consistent with the source chapters.
- [ ] Original requirement IDs are preserved and traceability is updated.
- [ ] Prototype interactions are working, not just static screenshots, where prototype functionality is being added.
- [ ] Synthetic sample data only; simulated behavior is clearly labeled.
- [ ] Quantity validation covers applicable platform/product minimum, Farmer minimum and current availability.
- [ ] An order request is not represented as a completed sale.
- [ ] Market-observed, asking and completed-order prices remain distinct.
- [ ] Payment wording does not imply platform processing, holding or guaranteeing funds.
- [ ] Transport wording does not imply automated Driver assignment or live tracking.
- [ ] Long translated labels wrap; lower-end Android impact is considered.
- [ ] Tests or manual checks and actual results are recorded.
- [ ] No secrets, real .env files, phone numbers, email addresses or interview participant data.
- [ ] At least one independent review is complete.

## Documentation and prototypes

- Cite the source chapter and section/page where available.
- Use TBD rather than inventing facts or decisions.
- Each prototype project must document its own stack, setup, demo data, limitations and run instructions.
- Do not describe prototype simulation as production behavior or proof of deployment.
