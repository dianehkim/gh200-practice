# 04: Caching, artifacts, job summaries, retention

**Domains:** Author and manage workflows (*caching and artifact management*) and
Secure and optimize (*caching and artifact retention for efficiency*)

## Goal
Speed up a slow step with a cache, pass build output between jobs with artifacts, and
manage artifacts with the CLI and REST API.

## Steps
1. Copy `starter.yml` to `.github/workflows/04-cache-artifacts.yml`.
2. Complete the TODOs:
   - Cache the folder `app/.cache`. The key must include the runner OS and the **hash of
     `app/data-version.txt`**, with a `restore-keys` fallback prefix.
   - Only run the slow "generate data" step on a **cache miss**.
   - Upload `app/dist/` as an artifact named `app-build`, kept for **3 days**, and fail
     if no files are found.
   - In a second job, download the artifact and print its contents.
3. Run it twice: `gh workflow run "04 Cache and artifacts"`.
   The second run should skip the 20-second step. Check the "Cache hit?" line.
4. Change `app/data-version.txt` to `2`, push, and run again. What happened to the cache?

## Explore with the CLI and REST API
```bash
gh run list --workflow "04 Cache and artifacts"
gh run download <run-id> -n app-build -D ./downloaded     # download an artifact
gh api repos/{owner}/{repo}/actions/artifacts --jq '.artifacts[] | {name, size_in_bytes, expires_at}'
gh cache list                                                # list Actions caches
gh cache delete <key>                                        # delete one

# Repo-level default retention for artifacts and logs (if this endpoint isn't available to
# you, use Settings > Actions > General > "Artifact and log retention")
gh api repos/{owner}/{repo}/actions/permissions/artifact-and-log-retention
gh api -X PUT repos/{owner}/{repo}/actions/permissions/artifact-and-log-retention -F days=30
```

## Check yourself
1. Cache vs artifact: when do you use each?
2. When does a cache entry get evicted?
3. Can a cache created on a feature branch be used by `main`? Can `main`'s be used by a feature branch?
4. What's the default retention for artifacts and logs, and how do you override it for one upload?
5. `actions/setup-node` can cache npm downloads for you. Which input turns that on?
