# Contributing

This is a shared university project. Keep changes reviewable, tied to an approved requirement or decision, and within the MVP scope.

## Before starting

1. Read README.md, AGENTS.md and the relevant documents under docs/.
2. Read Chapters One, Two and Three under docs/chapters/. They are the academic source of truth.
3. Identify the original FR/NFR/BR/UC IDs. Do not create substitute IDs.
4. Check open issues and pull requests for overlapping work.
5. Raise a scope question before implementing an unapproved capability.

## Branches

- `main` is the stable integration branch. The repository owner must enable GitHub branch protection for it; until verified, treat it as protected by team policy and never push directly.
- Use these prefixes:
  - `feat/<short-description>` — approved feature work.
  - `fix/<short-description>` — defect fixes.
  - `docs/<short-description>` — documentation.
  - `proto/<short-description>` — HTML prototype work.
- Keep branches focused. Do not force-push shared branches.

## Required GitHub branch protection

The branch-protection setting could not be applied or verified through the available repository integration. A repository admin must configure it in GitHub:

1. Open **Settings → Branches → Add branch protection rule** (or the repository's Rulesets page).
2. Branch name pattern: `main`.
3. Require a pull request before merging.
4. Require at least **1 approving review**.
5. Require conversation resolution before merging.
6. Block force pushes and branch deletion.
7. Do not require status checks until the project has configured CI checks; add the checks later.
8. Save the rule and verify it is active for `main`.

## Commits

Use a short imperative subject with a type prefix:

- `feat: add buyer listing filters`
- `fix: validate order quantity against availability`
- `docs: clarify price record types`
- `proto: add listing details concept`
- `chore: update repository guidance`

Keep commits logically grouped. Do not include secrets, personal data, generated build output or unrelated formatting changes.

## Pull requests and review

- Open a pull request from the working branch into `main`.
- Include context, linked issue(s), affected requirement IDs, implementation summary and verification performed.
- Request at least **one reviewer** who is not the author.
- Do not approve your own pull request or merge while required review is outstanding.
- Address review comments or explain why a requested change is not appropriate.
- Use a draft pull request when work is not ready for review.
- Remove personal data and credentials from screenshots, logs and recordings.

## Definition of done

- [ ] Within approved scope and consistent with the source chapters.
- [ ] Original requirement IDs are preserved.
- [ ] Relevant documentation and traceability are updated.
- [ ] Server-side validation checks requested quantity against platform minimum, farmer minimum and available quantity.
- [ ] An order request is not represented as a completed sale.
- [ ] Market-observed, asking and completed-order prices remain distinct, with their source/date/location/product/unit context handled transparently.
- [ ] An offline draft is not shown as published without server confirmation.
- [ ] Payment wording does not imply platform processing, holding or guaranteeing funds.
- [ ] Transport wording does not imply automated driver assignment or live tracking.
- [ ] Long translated labels wrap; lower-end Android impact is considered.
- [ ] Tests or manual checks and their actual results are recorded.
- [ ] No secrets, real .env files, phone numbers, email addresses or interview participant data are included.
- [ ] At least one independent review is complete.

## Documentation and prototypes

- Cite the source chapter and section/page where available.
- Use TBD rather than inventing facts or decisions.
- Each future HTML prototype belongs at `prototypes/NNN-name/index.html`, is self-contained and uses synthetic sample data only.
- A prototype is not production behavior or proof of implementation.
