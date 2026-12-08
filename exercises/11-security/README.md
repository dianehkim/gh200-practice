# 11: Security hardening

**Domain:** Secure and optimize automation: *script injection, GITHUB_TOKEN permissions,
SHA pinning, OIDC, action policies*

> **Important:** Part A deliberately runs an **insecure** workflow. Anyone can open issues on a
> public repo, so do Part A in a **private** repo, or delete the insecure workflow
> **immediately** after the demo. Never leave `insecure.yml` in a public repo.

## Part A: See script injection happen, then fix it
1. Create the label the workflow uses: `gh label create triage`
2. Copy `insecure.yml` to `.github/workflows/11-insecure.yml` and push.
3. Open an issue with this exact title:
   ```
   bug"; echo "INJECTED - this command came from the issue title"; echo "
   ```
4. Open the run log for "11 Insecure triage". Your text ran as a **shell command**.
5. Now write `.github/workflows/11-secure.yml` that does the same job safely. Delete the insecure file.
   Your fixed version must:
   - Never put `${{ github.event.* }}` straight into `run:`.
   - Use **least-privilege** `permissions:` (what's the minimum this job needs?).
   - Use the built-in `GITHUB_TOKEN` instead of a personal access token.
   - Not check out code it doesn't need.
6. Open another issue with the same malicious title and confirm it's printed as plain text.

## Part B: Pin actions to full commit SHAs
```bash
# Find the commit SHA behind a tag (works for annotated and lightweight tags)
gh api repos/actions/checkout/commits/v4 --jq .sha
```
Change every `uses: actions/checkout@v4` in one of your workflows to
`uses: actions/checkout@<40-char-sha> # v4` and run it.

## Part C: OIDC token (no cloud account needed)
Copy `oidc.yml` to `.github/workflows/11-oidc.yml`, complete the TODO, and run it. It requests an
OIDC token and prints its **claims**, the fields a cloud provider checks before trusting your workflow.
Try running it without the TODO line and read the error.

## Part D: Repository settings (click through these)
**Settings, Actions, General**:
- **Actions permissions**: switch to "Allow *owner*, and select non-*owner*, actions". Allow only
  actions created by GitHub, then run a workflow that uses a third-party action and read the error.
  Switch back afterwards.
- **Workflow permissions**: set the default `GITHUB_TOKEN` to **read repository contents** only.
- Find the setting that controls whether Actions can **create and approve pull requests**.
- Find the **fork pull request** approval settings.

## Check yourself
1. Why does passing the title through `env:` stop the injection?
2. When does the `GITHUB_TOKEN` expire, and what decides its permissions?
3. Why is a commit SHA safer than a tag like `@v4`?
4. Which permission must a job have to request an OIDC token?
5. Why is `pull_request_target` combined with checking out the PR's head code dangerous?
6. Name two other ways to make the injected step safe besides an env variable.
