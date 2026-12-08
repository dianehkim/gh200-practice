# GH-200 GitHub Actions: Hands-on Practice Repo

13 practical exercises mapped to the **GH-200 skills measured (January 2026)**. Each one has a
short brief, a starter file with `TODO`s, a way to test it on real GitHub runners, and a
worked solution.

## Setup (5 minutes)

1. Create a **new public repository** on GitHub, for example `gh200-practice`.
   Use a public repo because standard GitHub-hosted runners are free there, and environment
   protection rules and artifact attestations are available on every plan.
2. Push this folder to it:
   ```bash
   cd gh200-practice
   git init -b main
   git add .
   git commit -m "Practice repo"
   gh repo create gh200-practice --public --source . --push
   ```
   (Or create the repo in the browser and `git remote add origin ...` + `git push -u origin main`.)
3. Install the GitHub CLI (`gh`) and run `gh auth login`. Several exercises use it.

## How to do an exercise

1. Read `exercises/NN-name/README.md`.
2. Copy the starter file(s) to the location the brief says (usually `.github/workflows/`).
3. Fill in the `TODO`s **without peeking**. Use the [GitHub Actions docs](https://docs.github.com/actions).
4. Commit, push, and check the **Actions** tab. Fix until it's green.
5. Answer the "Check yourself" questions, then compare with `solutions/NN-name/` and
   `solutions/ANSWERS.md`.

Tip: install [actionlint](https://github.com/rhysd/actionlint) (and the GitHub Actions extension for
VS Code) to catch YAML and expression mistakes before you push. Every solution here passes it.

Tip: once you finish an exercise, disable its workflow (Actions tab, then "..." and "Disable workflow")
so it doesn't run on every push. That's also exam material: disabling is not the same as deleting.

## Exercises and exam domains

| # | Exercise | Exam domain |
|---|----------|-------------|
| 01 | Triggers and manual inputs | 1. Author and manage workflows (20–25%) |
| 02 | Jobs, dependencies, outputs, conditions | 1. Author and manage workflows |
| 03 | Matrix strategies | 1 + 2. Consume and troubleshoot |
| 04 | Caching, artifacts, job summaries, retention | 1 + 5. Secure and optimize |
| 05 | Service containers | 1. Author and manage workflows |
| 06 | Reusable workflows | 1 + 2 + 4 |
| 07 | Composite action | 3. Author and maintain actions (15–20%) |
| 08 | JavaScript and Docker actions, versioning | 3. Author and maintain actions |
| 09 | Troubleshoot a broken workflow, workflow commands, debug logs | 2. Consume and troubleshoot (15–20%) |
| 10 | Secrets, variables, environments | 4. Manage Actions for the enterprise (20–25%) + 5 |
| 11 | Security hardening: script injection, GITHUB_TOKEN, SHA pinning, OIDC | 5. Secure and optimize (10–15%) |
| 12 | Concurrency, attestations, badges, YAML anchors | 1 + 5 |
| 13 | Org-level: templates, policies, self-hosted runners, REST API (optional, free org) | 2 + 4 |

Track your progress:

- [ ] 01  - [ ] 02  - [ ] 03  - [ ] 04  - [ ] 05  - [ ] 06  - [ ] 07
- [ ] 08  - [ ] 09  - [ ] 10  - [ ] 11  - [ ] 12  - [ ] 13

## What's in this repo

```
app/                 Tiny Node.js app (no dependencies) used by the exercises
exercises/NN-*/      Briefs + starter files with TODOs
solutions/NN-*/      Worked solutions
solutions/ANSWERS.md Answers to every "Check yourself" question
```

The sample app uses only Node's built-in test runner, so `npm ci`, `npm test` and
`npm run build` work with no downloads.

> Action versions used here (`actions/checkout@v4`, `actions/setup-node@v4`, `actions/cache@v4`,
> `actions/upload-artifact@v4`, etc.) were current at the time of writing. If a newer major
> version exists, using it is fine and is good practice.
