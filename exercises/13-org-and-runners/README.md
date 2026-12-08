# 13: Organization-level management, self-hosted runners, REST API (optional)

**Domains:** Consume and troubleshoot (*organization workflow templates*) and Manage Actions for
the enterprise (*governance, runners at scale, secrets via API*)

You need a **free organization** for parts A and B: click your avatar, then **Your organizations**, then **New organization**,
and choose the Free plan. Part C needs a machine you control (your laptop is fine). Some features
(for example custom runner groups or org-wide required workflows) depend on the plan. If a
setting is greyed out, note which plan it needs. That's useful exam knowledge too.

## Part A: Organization workflow templates (starter workflows)
1. In your org, create a public repo named **`.github`**.
2. Add the files from `workflow-templates/` in this folder to a folder called `workflow-templates/` in that repo.
3. Create another repo in the org and copy the **contents** of this repo's `app/` folder to its root
   (so `package.json` and `package-lock.json` sit at the top level). Open its **Actions** tab, then
   **New workflow**. Your template should appear under your org's name.
4. Use it, and notice that `$default-branch` was replaced with the repo's real default branch.
5. Edit the template in `.github`. Does the workflow you already created change? Why or why not?

## Part B: Organization policies, secrets and variables
1. **Org Settings, Actions, General**: switch to allowing only actions from the org plus
   GitHub-created actions. Run a workflow that uses a Marketplace action from another author and read
   the error. Restore the setting afterwards.
2. Create org-level secrets and variables, and limit their **repository access**:
   ```bash
   gh secret set ORG_TOKEN --org <org> --visibility selected --repos <repo1> --body dummy
   gh variable set GREETING --org <org> --visibility all --body "hello from the ORG"
   ```
   Add a repo-level `GREETING` too, and check which one wins.
3. Look at the **Runners** and **Runner groups** pages and note what your plan allows.

## Part C: Self-hosted runner
1. In your practice repo, go to **Settings, Actions, Runners, New self-hosted runner**, and follow the
   commands for your OS. When `config` asks for labels, add `practice`.
2. Start it (`./run.sh` or `run.cmd`) and confirm it shows as **Idle**.
3. Copy `self-hosted.yml` to `.github/workflows/13-self-hosted.yml` and run it.
4. Stop the runner and run the workflow again. What does the job show while it waits?
5. Re-configure it as an **ephemeral** runner (`./config.sh ... --ephemeral`), run two jobs, and
   watch what happens after the first one.
6. Remove the runner when you're done (`./config.sh remove --token <token>`).

## Part D: REST API with `gh api`
```bash
# Runs and logs
gh api repos/{owner}/{repo}/actions/runs --jq '.workflow_runs[:5][] | {id, name, status, conclusion}'
gh api repos/{owner}/{repo}/actions/runs/<run-id>/logs > logs.zip
gh api -X DELETE repos/{owner}/{repo}/actions/runs/<run-id>          # delete one run

# Workflows: list, disable, enable
gh api repos/{owner}/{repo}/actions/workflows --jq '.workflows[] | {id, name, state}'
gh workflow disable "01 Triggers"
gh workflow enable "01 Triggers"

# Runners and secrets
gh api repos/{owner}/{repo}/actions/runners
gh api repos/{owner}/{repo}/actions/secrets --jq '.secrets[].name'

# Usage and permissions
gh api repos/{owner}/{repo}/actions/permissions
gh api repos/{owner}/{repo}/actions/permissions/workflow
```

## Part E: What's preinstalled on a hosted runner?
Open any run, expand **Set up job**, then **Runner Image**, and follow the **Included Software** link.
Find the preinstalled Node, Python and Docker versions on `ubuntu-latest`, and which Windows
Server version `windows-latest` currently maps to.

## Check yourself
1. Starter (template) workflow vs reusable workflow: what happens to existing repos when you update each one?
2. Why doesn't a self-hosted runner need any inbound firewall ports?
3. When is an offline self-hosted runner removed automatically?
4. What's the advantage of ephemeral runners, and what tool autoscales them on Kubernetes?
5. Which GitHub-hosted runner option gives you static IP addresses for an IP allow list?
6. Why are self-hosted runners risky on public repositories?
