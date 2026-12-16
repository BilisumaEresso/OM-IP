# GitHub Repository Settings

**Status:** configuration guide. The `main` branch has not yet been confirmed as technically protected.

A repository administrator should open **Settings → Branches → Add branch protection rule** and configure:

| Setting | Required value |
|---|---|
| Branch name pattern | `main` |
| Require a pull request before merging | Enabled |
| Required approving reviews | 1 minimum |
| Require conversation resolution | Enabled |
| Allow force pushes | Disabled |
| Allow deletions | Disabled |
| Required status checks | None until CI checks exist; configure after CI is introduced |

After saving, verify the rule is active for `main`. Team policy is not a substitute for GitHub enforcement.

The repository's CODEOWNERS file contains commented `@TBD-*` placeholders. Replace them with verified GitHub usernames and uncomment the rules before enabling mandatory code-owner review. Do not enable a code-owner review requirement while all owners remain placeholders.
