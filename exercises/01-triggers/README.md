# 01: Triggers and manual inputs

**Domain:** Author and manage workflows: *configure workflow triggers and events*

## Goal
Make one workflow that can be started in four different ways, and that reports how it was started.

## Steps
1. Copy `starter.yml` to `.github/workflows/01-triggers.yml`.
2. Complete the TODOs:
   - Run on **push to `main`**, but **only when files under `app/` change**.
   - Allow **manual runs** with two inputs:
     - `environment`: a **choice** of `dev`, `staging`, `prod` (required, default `dev`)
     - `dry_run`: a **boolean**, default `true`
   - Run on a **schedule**: every Monday at 09:00 UTC.
   - Allow **`repository_dispatch`** with the event type `ping`.
   - Print the event name and ref. Print the inputs **only** for manual runs, and the
     dispatch payload **only** for `repository_dispatch`.
3. Push to `main`.

## Test it
```bash
# Manual run with inputs
gh workflow run "01 Triggers" -f environment=prod -f dry_run=false

# External webhook-style trigger
gh api repos/{owner}/{repo}/dispatches -f event_type=ping -f 'client_payload[msg]=hello'

# Path filter: this should trigger a run...
echo "// touch" >> app/src/math.js && git commit -am "touch app" && git push
# ...and this should NOT
echo "notes" >> README.md && git commit -am "touch readme" && git push
```
(`gh api` fills in `{owner}` and `{repo}` automatically when you run it inside the repo folder.)

## Check yourself
1. Which branch and commit does a `schedule` trigger run on?
2. Why might `workflow_dispatch` not show the "Run workflow" button for a workflow that exists only on a feature branch?
3. How do you read the `dry_run` input inside a step, and what type is it?
4. Where does `client_payload` show up in the contexts?
