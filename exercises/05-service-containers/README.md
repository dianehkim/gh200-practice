# 05: Service containers

**Domain:** Author and manage workflows: *use service containers for dependent services*

## Goal
Run a PostgreSQL database next to your job and query it two ways: from a job that runs
**directly on the runner**, and from a job that runs **inside a container**.

## Steps
1. Copy `starter.yml` to `.github/workflows/05-services.yml`.
2. Complete the TODOs:
   - Add a `postgres:16` service with `POSTGRES_PASSWORD=postgres` and `POSTGRES_DB=practice`.
   - Add a **health check** (`pg_isready`) so steps don't start before the DB is ready.
   - Job 1 (on the runner): map port 5432 and connect to the right host.
   - Job 2 (job inside a `postgres:16` container): connect using the **service label** as the hostname.
3. Run: `gh workflow run "05 Service containers"`.
4. Experiment: remove the health-check options and run again. Does it still pass every time?

## Check yourself
1. Why is the hostname `localhost` in one job and the service label in the other?
2. Why don't you need `ports:` when the job itself runs in a container?
3. Which runner operating system do service containers require?
4. Where do you see the service container's startup logs in the run?
