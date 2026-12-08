# 12: Concurrency, timeouts, artifact attestations, badges, YAML anchors

**Domains:** Author and manage workflows and Secure and optimize (*attestations / provenance,
performance and cost*)

## Part A: A hardened release build
1. Copy `starter.yml` to `.github/workflows/12-release.yml` and complete the TODOs:
   - **Concurrency**: one run per workflow and branch; a new run **cancels** the one in progress.
   - Workflow-level `permissions: contents: read`. The build job adds **only** what attestations need.
   - A **10-minute timeout** on the job.
   - Create a **build provenance attestation** for `app/dist/app.txt`.
2. Run it twice quickly (within 60 seconds; the job sleeps on purpose):
   ```bash
   gh workflow run "12 Release build" && sleep 5 && gh workflow run "12 Release build"
   ```
   The first run should show as **cancelled**.
3. Verify the attestation:
   ```bash
   gh run download <run-id> -n release -D ./release
   gh attestation verify ./release/app.txt -R <owner>/<repo>
   ```
   Then edit `./release/app.txt` and verify again. What happens?
4. Find the attestation in the repo's **Actions, Attestations** page.

## Part B: Status badge
Add this to the top of the repo's README, push, and check that it renders:
```markdown
![Release build](https://github.com/<owner>/<repo>/actions/workflows/12-release.yml/badge.svg)
```
Try adding `?branch=main` and `?event=workflow_dispatch` to the URL.

## Part C: YAML anchors
1. Copy `anchors.starter.yml` to `.github/workflows/12-anchors.yml`. Remove the duplication using an
   **anchor** (`&`) and **aliases** (`*`). Run it and check that both jobs see the same environment variables.
2. Experiment: move `EXTRA` from the step into the `test` job's `env` by using a **merge key**
   (`<<: *common-env` plus `EXTRA: only-in-test`). Push and read what GitHub says when it validates the
   workflow. At the time of writing, anchors and aliases are accepted but `<<` merge keys are rejected.
   Check whether that's still true, and be ready to *read* and expand all three on the exam.

## Check yourself
1. What's the difference between `concurrency` at workflow level and at job level?
2. Which three permissions does `actions/attest-build-provenance` need?
3. What does an attestation prove, and what doesn't it prove?
4. What's the default `timeout-minutes` if you don't set one?
5. After YAML anchors are expanded, how do you see the "real" structure of a job when debugging?
