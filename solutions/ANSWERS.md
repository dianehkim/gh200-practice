# Answers to "Check yourself"

Answers are short on purpose. If one surprises you, look it up in the
[GitHub Actions docs](https://docs.github.com/actions) and re-run the exercise.

## 01: Triggers
1. The **latest commit on the default branch**. Scheduled runs use UTC and can be delayed when
   GitHub is busy. In public repos, scheduled workflows are disabled automatically after 60 days
   without repository activity.
2. `workflow_dispatch` (and `repository_dispatch`) only work when the workflow file exists on the
   **default branch**. After that, you can choose another branch to run it on.
3. `${{ inputs.dry_run }}` (or `github.event.inputs.dry_run`). In the `inputs` context it keeps its
   **boolean** type. In `github.event.inputs` it's a string.
4. `github.event.client_payload`, plus `github.event.action`, which holds the event type.

## 02: Jobs and outputs
1. `version` succeeded, `build` failed, `deploy` was **skipped** (its implicit `success()` was false),
   and `on-failure` **ran** because `failure()` is true when any job it needs failed.
2. The runner reads `$GITHUB_ENV` **between** steps, so new values only exist in later steps.
3. `steps.<id>.outputs` is within one job. `needs.<job>.outputs` reads **job outputs** (declared
   under `jobs.<id>.outputs`) from a job you depend on.
4. `success()`.

## 03: Matrix
1. **9 jobs**: 3 × 3 = 9, minus 1 exclude = 8, plus 1 new include combination (`node: current`) = 9.
2. An `include` entry **extends** every existing combination it can be added to without overwriting any
   original matrix value. If it would overwrite one (like a new `node` value), it **creates a new**
   combination.
3. 256 jobs per workflow run.
4. `fail-fast: false` stops one failure from **cancelling** the other matrix jobs. `continue-on-error: true`
   lets a job fail **without failing the workflow run**.

## 04: Cache and artifacts
1. **Cache**: reuse files that rarely change (dependencies) **between runs**. **Artifact**: keep files a
   run **produced** (builds, reports, logs), share them between jobs, and download them later.
2. When it hasn't been accessed for **7 days**, or when the repo goes over its cache storage limit
   (10 GB by default). Then the least recently used entries are removed.
3. Caches are scoped to a branch. A feature branch (and a PR's merge ref) can restore caches from its
   **base or default branch**, but `main` **cannot** use a cache created on a feature branch, and sibling
   branches can't share caches.
4. **90 days** by default, configurable at repo, org and enterprise level. Override per upload with
   `retention-days:` (it can't exceed the repo/org maximum).
5. `cache:` (e.g. `cache: npm`). It needs a lock file and an existing package-manager cache folder.

## 05: Service containers
1. On the runner, the service's port is **mapped to the host**, so you reach it on `localhost`. When the job
   runs in a container, the job and service share a Docker **network**, where the **service label** is a
   hostname.
2. Containers on the same Docker network can reach each other's ports directly.
3. **Linux** (for GitHub-hosted runners, `ubuntu-*`).
4. In the **"Initialize containers"** step of the job log.

## 06: Reusable workflows
1. **Job level**: `jobs.<id>.uses`.
2. `uses: OWNER/REPO/.github/workflows/FILE.yml@v1` (the ref can be a tag, branch or SHA).
3. No. A calling job can only have `uses`, `with`, `secrets`, `needs`, `if`, `permissions`,
   `strategy`, `concurrency` and a few others. It can't have `steps:` or `runs-on:`.
4. Step output, then job output (`jobs.<id>.outputs`), then workflow output (`on.workflow_call.outputs.*.value`),
   then the caller reads `needs.<calling-job>.outputs.<name>`.
5. **Reusable workflow**: a whole, centrally versioned workflow (with its own jobs and runners) called at the job
   level. **Composite action**: a bundle of steps used as one step. **Starter workflow**: a template you copy once,
   which is independent afterwards.

## 07: Composite action
1. A local action is just files in the repo. Without checkout, the runner's workspace is empty.
2. `shell:` on every `run:` step.
3. A composite output needs `value:` that maps to a step output. JavaScript/Docker outputs are declared
   without `value:` and set at runtime by writing to `$GITHUB_OUTPUT`.
4. A **reusable workflow**. A composite action runs inside the caller's job and runner.

## 08: JavaScript and Docker actions
1. As the environment variable `INPUT_WHO`.
2. **Linux** only.
3. They run directly on the runner's Node runtime. A Docker action has to build or pull an image first.
4. A **public** repo, a **single** action with its metadata file (`action.yml`) at the **root**, a unique name
   that doesn't clash with existing actions or users, accepting the Marketplace developer agreement
   (2FA required), and publishing through a **release**.
5. `@v1`: you get fixes automatically, but the tag can move to code you haven't reviewed. `@v1.0.1`: more
   stable, but tags can still be moved or deleted. **Commit SHA**: immutable and the safest, but you have to
   update it yourself (Dependabot can do that).
6. The icon and colour for the action's GitHub Marketplace listing.

## 09: Troubleshooting
1. `ACTIONS_STEP_DEBUG`: extra **step** debug output (including `::debug::` messages).
   `ACTIONS_RUNNER_DEBUG`: **runner diagnostic** logs (runner and worker logs added to the log archive).
2. On the **run summary page** as annotations, and on the file's lines in pull request "Files changed" views.
3. No. Masking only applies to output **after** the mask is registered.
4. **All jobs**: everything runs again. **Failed jobs**: failed jobs and the jobs that depend on them.
   **Single job**: that job and the jobs that depend on it. Re-runs use the same commit and the same
   trigger event.

## 10: Secrets, variables, environments
1. The **environment** value. Precedence for variables (and secrets) is: environment, then repository,
   then organization.
2. The `secrets` context isn't allowed in `if:`. Workaround: set a job-level (or workflow-level) `env:`
   from the secret, then test `env.X` in `if:`.
3. GitHub **masks** it as `***`. Transformed values (for example base64-encoded) are **not** masked automatically.
4. No. Except for `GITHUB_TOKEN` (read-only), secrets aren't passed to workflows triggered by pull
   requests from forks.
5. **48 KB**.
6. Required reviewers, wait timer, deployment branch and tag restrictions, custom deployment protection
   rules (for example, "prevent self-review" is an option for reviewers).

## 11: Security
1. The expression is expanded into an **environment variable's value**, and the shell then treats
   `$TITLE` as **data**. With inline `${{ }}`, the text is pasted into the script **before** the shell runs it.
2. It expires when the **job finishes** (or after 24 hours at most). Permissions come from the repo/org
   default (permissive or read-only) and are narrowed by the `permissions:` key at workflow or job level.
3. Tags can be **moved** (for example by a compromised maintainer account) to point at malicious code. A full commit
   SHA is immutable.
4. `id-token: write`.
5. `pull_request_target` runs in the **base repo's context** with secrets and a write-capable token.
   Running the PR's untrusted code there can steal secrets or tamper with the repo.
6. Use an action (for example `actions/github-script`) that receives the value as an **input**; validate or
   sanitise the input; avoid using untrusted fields at all; and use least-privilege permissions to limit
   the damage.

## 12: Release hardening
1. Workflow-level `concurrency` limits **whole runs**. Job-level `concurrency` limits only that **job**
   (other jobs in the run continue).
2. `id-token: write`, `attestations: write` and `contents: read`.
3. It proves **where and how** the artifact was built: which repo, workflow, commit and trigger, signed via
   Sigstore. It doesn't prove the code is **free of bugs or vulnerabilities**.
4. **360 minutes** (6 hours).
5. Expand them in your head or editor (the exam may ask you to "expand" anchors and merge keys). The
   run's workflow file view and the editor's YAML tooling also help.

## 13: Organization and runners
1. Updating a **starter template** doesn't change repos that already used it, because they got a **copy**.
   Updating a **reusable workflow** affects every caller that references that ref (for example `@main` or a moved tag).
2. The runner makes **outbound** HTTPS (443) long-poll connections to GitHub to fetch jobs.
3. After **14 days** without connecting (ephemeral runners: 1 day).
4. Each job starts on a **clean** machine (no leftover state or secrets) and the runner is removed after one job.
   **Actions Runner Controller (ARC)** autoscales them on Kubernetes.
5. **Larger runners**, which can be assigned static IP address ranges.
6. Anyone who can open a pull request from a fork could run **untrusted code on your machine** and
   persist things between jobs.

There's no separate solution folder for 13. The provided template, properties file and
`self-hosted.yml` are already complete.
