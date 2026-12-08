# 09: Troubleshoot a broken workflow, workflow commands, debug logging

**Domain:** Consume and troubleshoot workflows: *diagnose failed runs, interpret behavior, use logs*

## Part A: Fix the broken workflow
`broken.yml` contains **seven bugs**. Some fail loudly, some fail silently (the run is green
but the result is wrong).

1. Copy `broken.yml` to `.github/workflows/09-broken.yml` and run it:
   `gh workflow run "09 Fix me"`
2. Use the run logs, the run graph and the docs to find and fix **all seven bugs**. Don't stop at
   "it's green": check that every printed value is what you'd expect.
3. Keep a list of each bug and how you spotted it. Compare with `solutions/09-troubleshooting/`.

Expected output once it's fixed, on `main`:
- `Value is 42`
- `MY_VAR is hello` (in the step **after** it was set)
- `Running on main`
- A PowerShell directory listing
- `Greeting - hello there` (with the default input)

## Part B: Workflow commands and debug logging
1. Copy `commands.yml` to `.github/workflows/09-commands.yml` and run it.
2. Look for: the collapsible **group**, the **notice** and **warning** annotations (where do they appear?),
   the **masked** value, and the missing **debug** line.
3. Turn on debug logging in two ways and compare:
   - In the run page, choose **Re-run jobs**, then tick **Enable debug logging**.
   - Set a repository variable: `gh variable set ACTIONS_STEP_DEBUG --body true`, then run again.
     Afterwards, delete it: `gh variable delete ACTIONS_STEP_DEBUG`.
4. Download the full logs: `gh run view <run-id> --log` or **"..." then Download log archive**.

## Check yourself
1. What's the difference between `ACTIONS_STEP_DEBUG` and `ACTIONS_RUNNER_DEBUG`?
2. Where do `::warning file=...,line=...::` annotations show up besides the log?
3. Does `::add-mask::` hide a value that was printed *before* the mask command?
4. What's the difference between re-running "all jobs", "failed jobs" and a single job?
