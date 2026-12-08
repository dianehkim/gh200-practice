# 10: Secrets, variables and environments

**Domains:** Manage Actions for the enterprise (*secrets and variables at different scopes*) and
Secure and optimize (*environment protections and approval gates*)

## Goal
See how variables and secrets resolve at different scopes, and gate a "production" deploy behind
a manual approval.

## Setup
```bash
# Repository-level variable
gh variable set GREETING --body "hello from the REPO"

# Create two environments
gh api -X PUT repos/{owner}/{repo}/environments/staging
gh api -X PUT repos/{owner}/{repo}/environments/production

# Environment-level variable (overrides the repo one inside that environment)
gh variable set GREETING --env staging --body "hello from STAGING"

# Environment secret (dummy value)
gh secret set PROD_API_KEY --env production --body "fake-prod-key-999"
```
Then in **Settings, Environments, production**:
- Add **yourself** as a **required reviewer**.
- (Optional) Add a **wait timer** of 1 minute.
- Under **Deployment branches and tags**, allow only `main`.

## Steps
1. Copy `starter.yml` to `.github/workflows/10-environments.yml` and complete the TODOs.
2. Run it: `gh workflow run "10 Environments"`. The `production` job will **wait for your
   approval**. Approve it from the run page.
3. Compare what `vars.GREETING` printed in each job.
4. Try running it from a branch other than `main` (`gh workflow run "10 Environments" --ref my-branch`).
   What happens to the production job?

## Explore with the REST API and CLI
```bash
gh variable list
gh variable list --env staging
gh secret list --env production          # names only; values can never be read back
gh api repos/{owner}/{repo}/environments --jq '.environments[] | {name, protection_rules}'
gh api repos/{owner}/{repo}/actions/variables
```

## Check yourself
1. Precedence: if a variable named `GREETING` exists at org, repo and environment level, which value does a job with `environment: staging` get?
2. Why can't you write `if: secrets.PROD_API_KEY != ''` directly, and what's the workaround?
3. What happens when a secret value is printed in a log?
4. Are secrets available to workflows triggered by a pull request from a **fork**?
5. What's the size limit for a single secret?
6. List four kinds of environment protection rules.
