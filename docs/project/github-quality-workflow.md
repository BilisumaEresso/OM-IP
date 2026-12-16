# GitHub quality and review workflow

This document describes repository-wide governance for OM-IP. It applies to the current-semester prototypes and the production workspaces planned for the next semester.

## Pull request lifecycle

1. Create a focused branch from the latest `main`.
2. Make changes only in the correct project stage and directory.
3. Open a pull request into `main`; use a draft while work is incomplete.
4. Wait for the repository quality workflow and CodeRabbit review.
5. Request at least one independent human review.
6. Address review comments and resolve conversations.
7. Merge only after required checks and approvals pass.
8. Prefer **Squash and merge** to keep the integration history concise.
9. Delete the feature branch after merging.

Do not push directly to `main` or bypass repository rules.

## Automated review

CodeRabbit is connected at repository level and reads `.coderabbit.yaml`. Path-specific instructions distinguish:

- `prototypes/mobile/`: frontend-only Farmer/Buyer PWA using synthetic demo data and browser storage.
- `prototypes/admin-web/`: frontend-only Administrator prototype using synthetic demo data and browser storage.
- `mobile/`, `web/`, `admin-web/`, and `server/`: future production workspaces.
- `docs/`: academic-source alignment, requirement traceability and scope accuracy.

CodeRabbit is an additional reviewer. It does not replace an independent human approval or deterministic CI checks. If automatic review does not start, confirm the repository is enabled in the CodeRabbit dashboard and use the PR comment command `@coderabbitai review`.

## GitHub Actions currently enabled

`.github/workflows/repo-quality.yml` validates repository configuration on pull requests and pushes to `main`:

- YAML syntax for the CodeRabbit configuration, Dependabot configuration and workflow.
- CodeRabbit configuration against its published schema.
- Syntax of non-empty JSON files.

Empty JSON files are currently intentional tracked placeholders and are skipped. The workflow does not claim that either prototype builds or passes application tests.

## Dependency updates

Dependabot currently checks GitHub Actions versions weekly. npm updates are intentionally not configured yet because the prototype directories contain empty package-manifest placeholders, not valid npm projects.

When each application has a real `package.json` and committed lockfile, add an npm update entry for its directory:

- `/prototypes/mobile`
- `/prototypes/admin-web`
- `/mobile`
- `/web`
- `/admin-web`
- `/server`

Only add directories that contain an actual package manifest. Group compatible updates and review major-version changes carefully.

## Future CI checks

Once prototype implementation begins, add independent application jobs for each prototype:

- Install dependencies from its committed lockfile using `npm ci`.
- Run its lint command.
- Run its unit/component tests.
- Run its production build.
- Add PWA install/offline checks for the mobile prototype when those behaviors exist.

Production jobs for the root workspaces should be added when those projects are implemented next semester. Do not create fake passing checks or require checks that have not run successfully.

## Branch protection and required checks

The repository owner has configured an active ruleset named **Protect main**. Keep pull requests and independent review required.

After the repository quality workflow has completed successfully at least once, inspect the exact check name shown in the PR's Checks tab. Only then add that exact check as a required status check in the `main` ruleset. Do not guess the check name.

## Code ownership

The current `.github/CODEOWNERS` file contains commented placeholders. Replace them with verified GitHub usernames for the team before enabling required Code Owner review. Never invent usernames or assign ownership based only on a person's name.

## Security follow-ups

- Enable Dependabot alerts and security updates in repository settings.
- Enable secret scanning and push protection if available for the repository.
- Consider CodeQL once production source code exists and the supported language analysis can run successfully.
- Keep workflow permissions minimal and never place credentials in prototype seed data.
- Use synthetic data only in the semester prototypes.
