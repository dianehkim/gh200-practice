# 03: Matrix strategies

**Domains:** Author and manage workflows (*strategy and matrix*) and Consume and troubleshoot
(*interpret matrix expansions, rerun individual matrix jobs*)

## Goal
Test the app across operating systems and Node versions, and learn exactly how
`include`, `exclude`, `fail-fast`, `max-parallel` and `continue-on-error` behave.

## Steps
1. Copy `starter.yml` to `.github/workflows/03-matrix.yml`.
2. Complete the TODOs:
   - Matrix of `os`: `ubuntu-latest`, `windows-latest`, `macos-latest` and `node`: `20`, `22`, `24`.
   - **Exclude** macOS + Node 20.
   - **Include** an extra combination: `ubuntu-latest` + Node `current`, with an extra
     property `experimental: true`.
   - Don't cancel other jobs when one fails, and run at most 4 jobs at once.
   - Let the experimental job fail without failing the run.
   - Give each job a readable name that shows its OS and Node version.
3. **Before you push, predict:** how many jobs will this create?
4. Run it: `gh workflow run "03 Matrix"`.
5. Now set the `break_windows` input to true, which makes Windows jobs fail on purpose. Run again,
   then **re-run only one failed Windows job** from the UI.
6. Bonus: switch `fail-fast` to `true` and run with `break_windows` again. What happens to the other jobs?

## Check yourself
1. How many jobs did the matrix produce, and why?
2. When does an `include` entry *extend* an existing combination, and when does it *create a new* one?
3. What's the maximum number of jobs a matrix can generate per workflow run?
4. What's the difference between `fail-fast: false` and `continue-on-error: true`?
