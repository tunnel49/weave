# Evidence: a branch for proposals

2026-12-26, on loom `9e3971d` and tackler `b187691`.

## What a reviewer sees
Fourteen of loom's pull requests that built a change, by what they would show of the proposal's folder:

| Way | Files of the folder | Lines |
|---|---|---|
| Today, moved to the archive | 4 to 9 | the ticked task list, and any other edit |
| Deleted by the build | 4 to 8 | 83 to 474 deleted |
| Marked as built, in place or deleted later | the task list and the mark | a few |
| On a branch of its own | none | none |

In [PR 783](https://github.com/tunnel49/loom/pull/783), 28 files are the change itself. Today 9 more rows are the folder.
Deleted, they would be 8 rows and 474 lines.

## The trial
[loom-e2e PR 69](https://github.com/tunnel49/loom-e2e/pull/69) went into a branch with no history in common with `main`.
It is closed, and its branches are deleted.

- The pull request showed the proposal's 4 files and nothing else.
- Its workflow laid the proposal over `main`'s specs and tried the merge. A proposal that fits
  [passed](https://github.com/tunnel49/loom-e2e/actions/runs/52000820257), and one that changes a requirement `main`
  doesn't have [failed](https://github.com/tunnel49/loom-e2e/actions/runs/52001040177).
- `validate` alone passed the second one too. Only trying the merge caught it.
- GitHub refuses a pull request from such a branch to `main`: "has no history in common with main". So one can't be merged
  into `main` by mistake.
- Not tried: the branch's rules, a build that starts from it, and the automatic removal.

`environment` is already such a branch in loom and tackler ([0011](../0011-settings-on-environment-branch/adr.md)).

## Does the history hold everything?
- **What is archived today:** yes. Every archived file is in `main`'s history through the commit that archived it. So the
  101 changes in loom, 171 in tackler and 3 in loom-e2e can be deleted from the tree.
- **It isn't true that a change was always on `main` before it was built.** 49 of loom's 101 changes, 166 of tackler's 171
  and all 3 in loom-e2e first came to `main` already archived.
- **What the new way loses:** the ticks, and edits to a proposal during its build. Of loom's 52 changes that were on
  `main` first, 5 had other specs when they were archived. From now on such an edit shows in the build's pull request, as
  a change to the spec itself.

## While a proposal waits
- Today `prepare` compares each requirement that a change touches with its text at the commit that last edited the
  change. The two branches have no commit in common, so the proposal has to record the commit of `main` it was checked
  against. The check on its pull request refuses one that is out of date.
- Builds take turns in a repo ([loom/ADR-0035](https://github.com/tunnel49/loom/blob/main/docs/decisions/0035-a-lock-in-temporal-keeps-one-build-per-repo/adr.md)),
  but their pull requests can wait side by side. When two change the same scenario, or both add one last in the same
  requirement, git reports a conflict and the later one is built again.
- None of the requirements touched by the 9 changes waiting in loom is touched by two of them. All proposals are on one
  branch, so the check can also name another that touches the same scenario.

## What reads the folders today
Only `prepare` puts files where an agent sees them, from one checkout. If it lays the proposal, fetched at its commit,
into that checkout, every step finds it where it looks now, reviewers included. No history is needed, so a shallow
checkout is enough.

| Reader in loom | Without the archive |
|---|---|
| `build/task.go` | asks `proposals` for the folder. When it is gone, a merged pull request of the factory for the Task says that it is built, so a reopened Task isn't proposed again |
| `internal/prepare/change.go` | takes the proposal from the build's commit, and no longer looks in the archive |
| `internal/prepare/outdated.go` | compares with the recorded commit of `main` |
| `internal/specrun/changes.go` | leaves a change that isn't there out, and says so, as it does today where there is no archive. A misspelled name then no longer fails |
| `internal/finalize/archive.go` | merges the specs, and leaves the proposal out of the commit |
| `internal/finalize/pullrequest.go` | opens a proposal's pull request into `proposals`; today the base is always `main` |
| `config/sandbox/implement.yaml`, `fix.yaml` | the agent ticks tasks in a file that `main` doesn't have, so what is done goes in its result |
| `config/sandbox/propose.yaml` | names the current specs as examples in place of the archive |
| `config/planning.json` | a build's pull request changes specs, so today's list would call it a Design. It is Code when it also changes code |
| `.github/workflows/start-task.yaml` | GitHub takes the workflow for a merged proposal from the branch it was merged into, so `proposals` needs one that starts the build |

In tackler no program reads the archive. 119 of its files name a path in it, nearly all of them in comments of tests.
Those paths stop working when the archive goes, so that is a cleanup of its own. No factory runs there, so a change is
merged into the specs by hand with the same command.

## The branch's rules
- **As on `main`:** an approved pull request, and no deletion or force push. The organization's rulesets `approval` and
  `protected-branches` name their branches, `environment` among them, and `proposals` is added there. They are set by
  hand today.
- **One required check,** the proposal's own. Tackler's `config/github/rulesets.yaml` can already hold that.
- **No merge queue.** It would only slow a branch where proposals don't affect each other.
- **The removal** is a pull request that deletes the folder of one built proposal and nothing else. The App that merges
  without an approval in factory repositories
  ([loom/ADR-0026](https://github.com/tunnel49/loom/blob/main/docs/decisions/0026-an-app-merges-in-factory-repos/adr.md))
  merges it once the build is on `main`. That record says never loom or tackler, so loom needs a new one that allows this
  one case, on this branch alone. If the removal fails, the folder stays and nothing is built twice.
- **The board** lists open pull requests whatever branch they go to, and calls one with a proposal a Design as today.

## The way over
Changes already on `main`, and the open pull requests that propose one there, are finished as they began. A pull request
can't be moved to a branch without common history, so moving them would mean opening each one anew.
