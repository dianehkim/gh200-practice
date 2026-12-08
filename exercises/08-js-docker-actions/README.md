# 08: JavaScript and Docker container actions, plus versioning

**Domain:** Author and maintain actions: *create custom actions, metadata, distribution, versioning*

## Goal
Build the other two action types from scratch, **without any npm dependencies**, so you can see
exactly how inputs and outputs work under the hood. Then practise release tagging.

## Part A: JavaScript action
1. Create `.github/actions/hello-js/` with `action.yml` and `index.js` (starters are in this folder).
2. Complete the TODOs:
   - `runs.using` must be a Node runtime (`node24`, or `node20` if your runner is older), with `main: index.js`.
   - In `index.js`, read the `who` input **from the environment** (no `@actions/core`). Print a
     greeting, emit a `::notice::`, and write a `greeting` output to `$GITHUB_OUTPUT`.

## Part B: Docker container action
1. Create `.github/actions/hello-docker/` with `action.yml`, `Dockerfile` and `entrypoint.sh`.
2. Complete the TODOs:
   - `runs.using: docker`, `image: Dockerfile`, and pass the `who` input as an **argument**.
   - `entrypoint.sh` prints the greeting and writes an `os` output (read from `/etc/os-release`).

## Part C: Use both
Copy `workflow.starter.yml` to `.github/workflows/08-custom-actions.yml`, complete it, and run
`gh workflow run "08 Custom actions"`. Then try changing the Docker job to `runs-on: windows-latest`
and see what happens.

## Part D: Versioning and distribution (do this in a NEW public repo)
```bash
# Move hello-js into its own repo with action.yml at the ROOT
# (run from your practice repo folder; the new repo is created NEXT to it, not inside it)
mkdir ../hello-js-action && cp .github/actions/hello-js/* ../hello-js-action/ && cd ../hello-js-action
git init -b main && git add . && git commit -m "Hello JS action"
gh repo create hello-js-action --public --source . --push

# Semantic version tag + moving major tag
git tag -a v1.0.0 -m "v1.0.0" && git push origin v1.0.0
git tag -f v1 && git push -f origin v1

# Make a fix, then release v1.0.1 and move v1 forward
git commit --allow-empty -m "fix" && git push
git tag -a v1.0.1 -m "v1.0.1" && git push origin v1.0.1
git tag -f v1 && git push -f origin v1
```
Now use it from your practice repo with `uses: <you>/hello-js-action@v1`, then `@v1.0.0`, then
`@<full commit SHA>`. Finally, open **Releases, then Draft a new release** in that repo and look at the
"Publish this Action to the GitHub Marketplace" option. You don't need to actually publish.

## Check yourself
1. How does an input named `who` reach a JavaScript action if you don't use `@actions/core`?
2. Which runner OS can run Docker container actions?
3. Why do JavaScript actions usually start faster than Docker actions?
4. What are the requirements for publishing an action to the Marketplace?
5. What's the trade-off between referencing `@v1`, `@v1.0.1` and a commit SHA?
6. What is the `branding` key in `action.yml` used for?
