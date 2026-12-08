# 06: Reusable workflows

**Domains:** Author and manage workflows (*`workflow_call` inputs, secrets, outputs*),
Consume and troubleshoot (*consume reusable workflows*), Enterprise (*reusable components*)

## Goal
Write one **reusable build workflow** and call it twice with different inputs: once passing
secrets with `inherit`, once mapping a secret explicitly. Then use its output.

## Setup
Create a dummy repository secret (never use real secrets for practice):
```bash
gh secret set DEPLOY_TOKEN --body "dummy-value-123"
```

## Steps
1. Copy `reusable-build.starter.yml` to `.github/workflows/reusable-build.yml`.
2. Copy `caller.starter.yml` to `.github/workflows/06-caller.yml`.
3. Complete the TODOs in the reusable workflow:
   - Trigger: `workflow_call` with inputs `node_version` (string, default `'22'`) and `run_tests`
     (boolean, default `true`), an optional secret `DEPLOY_TOKEN`, and an output `artifact_name`.
   - Map the job output to the workflow output.
4. Complete the TODOs in the caller:
   - `build-20` calls it with Node 20 and **`secrets: inherit`**.
   - `build-22` calls it with Node 22, tests off, and maps `DEPLOY_TOKEN` **explicitly**.
   - `report` prints both `artifact_name` outputs.
5. Run: `gh workflow run "06 Call reusable workflow"`.

## Check yourself
1. Is `uses:` for a reusable workflow placed at the step level or the job level?
2. What's the full syntax to call a reusable workflow from *another* repository at tag `v1`?
3. Can a job that calls a reusable workflow also have `steps:` or `runs-on:`?
4. How does a reusable workflow's output get from a step all the way to the caller?
5. Reusable workflow vs composite action vs starter workflow: one sentence each.
