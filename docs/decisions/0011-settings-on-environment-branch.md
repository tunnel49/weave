# Settings live on a protected `environment` branch

**Decided:** a setting that belongs to one organization or environment lives
in a file on the orphan branch `environment`, not in a GitHub variable and not on `main`.

**For your change**
- One environment: `environment`. Several: `environment/<name>`. Git can't hold both in one repo.
- The branch holds settings and a readme, no code. It is public, so no secrets.
- Code names only the branch and the file, so another organization can use it unchanged.
- A workflow checks out `refs/heads/environment` in a step of its own.
- A change there goes through an approved pull request, as on `main`, and starts no run. A plan made with
  the old settings fails at Apply.

**Turned down**
- Repository variables: changed without review or history.
- A file on `main`: ties the code to one organization.
- Variables of a GitHub environment, entered by hand or by a script, or one variable holding all of them:
  no review, and the same values copied to each environment.

**Look again when** GitHub reviews changes to variables, or OpenTofu writes them from reviewed code.

**Evidence:** 2026-12-23, [sources and where it applies](evidence/0011-settings-on-environment-branch.md).
