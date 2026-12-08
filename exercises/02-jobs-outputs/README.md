# 02: Jobs, dependencies, outputs, conditions

**Domain:** Author and manage workflows: *design workflow structure, manage execution and outputs*

## Goal
Build a 4-job pipeline that passes data between steps and jobs, writes a job summary,
and reacts to failure.

```
version ──► build ──► deploy (main only)
                 └──► on-failure (only if something failed)
```

## Steps
1. Copy `starter.yml` to `.github/workflows/02-jobs-outputs.yml`.
2. Complete the TODOs:
   - `version` job: compute `<package.json version>-<short sha>` (e.g. `1.0.0-a1b2c3d`) and
     expose it as a **job output**.
   - `build` job: **needs** `version`. Read the output. Use **`$GITHUB_ENV`** to create a
     `BUILD_LABEL` variable for later steps. Write a Markdown table to **`$GITHUB_STEP_SUMMARY`**.
     If the manual input `fail_build` is true, fail on purpose.
   - `deploy` job: runs only when both previous jobs succeed **and** the ref is `main`.
   - `on-failure` job: runs **only if** any earlier job failed.
3. Push, then also run it manually with `fail_build` set to true:
   `gh workflow run "02 Jobs and outputs" -f fail_build=true`

## Check yourself
1. In the run graph for the failing run, which jobs ran, which were skipped, and why?
2. Why can't you read `BUILD_LABEL` in the *same* step that wrote it to `$GITHUB_ENV`?
3. What's the difference between `steps.<id>.outputs.x` and `needs.<job>.outputs.x`?
4. What is the default status check when a job or step has no `if:`?
