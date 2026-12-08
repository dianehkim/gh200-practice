# 07: Composite action

**Domain:** Author and maintain actions: *action types, structure and metadata*

## Goal
Package the "set up Node, then run tests" steps into a **composite action** with inputs and an
output, and use it from a workflow in the same repo.

## Steps
1. Copy `action.starter.yml` to `.github/actions/setup-and-test/action.yml`.
2. Copy `workflow.starter.yml` to `.github/workflows/07-composite.yml`.
3. Complete the TODOs in the action:
   - Inputs `node-version` (default `'22'`) and `working-directory` (default `app`).
   - Output `node-used`, the exact Node version, taken from a step output.
   - `runs.using: composite`, with steps that set up Node, run `npm test` in the working directory,
     and record `node --version`.
4. Complete the workflow so it checks out the repo, calls the **local** action with Node 20,
   and prints the `node-used` output.
5. Run: `gh workflow run "07 Composite action"`.
6. Experiment: delete one `shell:` line from the action and run again. Read the error.

## Check yourself
1. Why does the workflow need `actions/checkout` *before* `uses: ./.github/actions/...`?
2. Which key is mandatory on every `run` step in a composite action that isn't needed in a workflow?
3. How does a composite action's output differ from a JavaScript action's output in `action.yml`?
4. Composite action vs reusable workflow: which one can contain multiple jobs and choose its own runner?
