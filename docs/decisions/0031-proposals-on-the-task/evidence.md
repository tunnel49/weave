# Evidence: proposals on the Task's issue

2026-12-26, on [loom-e2e#70](https://github.com/tunnel49/loom-e2e/issues/70) and in
[this run](https://github.com/tunnel49/loom-e2e/actions/runs/52001920909).

## What was tried
| Question | Seen |
|---|---|
| Does GitHub keep the versions? | Yes. Each edit is a version with its text, time and author, and the REST API gives them all |
| Does an edit start anything? | It leaves no event on the issue and doesn't change the issue's "updated" time. GitHub's docs name no webhook for it, as far as they were read |
| How large can one be? | 200,000 characters were accepted. The largest of 272 past changes in loom and tackler has 158,518, and half have under 7,000 |
| Is the signed text accepted? | Yes, with `gh attestation verify`, which `act` already uses for the agent's image |
| Is an earlier version, never signed, refused? | Yes |
| Is the signed text with one more line break refused? | Yes |
| Does the certificate name the environment that the job ran in? | Yes, though `gh` doesn't show that field |

**Not tried:** the approval. The trial's environment has no reviewer, since setting one is a setting. So the run noted
that nobody had approved it, and signed all the same. The real one stops there.

## Is the approval as safe as on a pull request?
**What is approved: at least as safe.** The run reads the text once. It shows that text and signs that text, so an edit in
between changes nothing. An edit afterwards has no signature.

**Who approves: safer, once the environment is set up.** On a pull request, anyone with Write other than its author can
approve, the sessions' machine user included. An environment lets only the reviewers it names approve. The run also asks
GitHub who approved it, and signs only if that is a person on the list. That covers an environment whose reviewer was
taken away by mistake.

**Who can write a proposal** matters less than it does today. An artifact can be written with Issues: write, or deleted
with its versions. A changed text isn't built, and a deleted one is still in the signed statement.

**What is worse is the reading:**
- Artifacts have no comments on lines. A person quotes the scenario in a comment on the issue instead.
- No thread has to be resolved first. The person has to reject the run, or leave it waiting.
- GitHub shows no difference between two versions. The run can: what the proposal changes in `main`'s specs, and what
  changed since the last version it showed.
- On 2026-12-25, GitHub's mobile app didn't show artifacts ([loom#660](https://github.com/tunnel49/loom/issues/660)). So
  the text is read on the run's page, in a browser, where the approval is too.

## How it goes
1. The step `propose` writes the proposal, runs the check, and the flow puts it on the Task as the artifact `Proposal`.
   It is one artifact, so that one version is all of it.
2. The AI reviewers of a design read that version, and their findings are a comment on the Task.
3. The flow starts the approving workflow in loom. It checks the text against `main`, shows it, and waits. A newer
   version cancels the run that waits, so there is one to approve per Task.
4. The person approves, or rejects and comments on the Task. A comment starts `propose` again, with the discussion.
5. The run signs, and starts the build.
6. The build reads the text, checks the signature, and compares the scenarios it changes with those at the commit of
   `main` in the statement. If `main` has other ones now, the proposal is out of date and goes back to step 1.
7. The merged pull request closes the Task. The proposal stays there, and its text is in the signed statement too.

An edit by hand in the browser starts nothing. The person starts the check again with a comment.

An environment waits 30 days at most. After that the flow has to ask again.

**Proposals for the same spec** don't find each other by themselves, and GitHub's search didn't find an artifact's text a
few minutes after it was written. The check can read the proposals of the open Tasks and name one that touches the same
scenario.

## Ways to sign
| | GitHub's attestations | A key in Cloud KMS |
|---|---|---|
| Who holds a key | nobody, each signature has a certificate for minutes | Google, and no person |
| What says who may sign | the workflow's name and branch, in the certificate | Google's trust in the job's environment, through Tackler |
| New settings | none | a key, grants and an Apply |
| Where the signature is | with the repo on GitHub, found by the text's hash | we store it ourselves |
| Limits | each use is in a public log for good, with the repo and the workflow. Free for public repos only | none of these |

A private repo would need GitHub Enterprise, or the KMS key.

## What reads the proposal
Only `prepare` puts files where an agent sees them. When it lays the artifact's text there, every step finds it as today,
reviewers included, and no archive or history is needed.

| Reader in loom | Then |
|---|---|
| `build/task.go` | asks the Task for its proposal and signature, in place of the folders on `main`. A merged pull request of the factory for the Task says that it is built |
| `internal/prepare/change.go`, `outdated.go` | read the artifact, and the commit of `main` from the statement |
| `internal/specrun/changes.go` | leaves a change that isn't there out, as it does today without an archive |
| `internal/finalize` | puts a proposal on the Task in place of opening a pull request, and a build merges the specs |
| `implement.yaml`, `fix.yaml`, `propose.yaml` | the agent's list of what is done goes in its result, since `main` has no `tasks.md` to tick |
| `config/planning.json` | a build changes specs, so today's list would call it a Design |

In tackler no program reads the archive, but 119 files name a path in it, nearly all in comments of tests. Those are
cleaned up before the archive goes. No factory runs there, so its steps are done by hand.

**What is archived today can go.** Every archived file is in `main`'s history through the commit that archived it: 101
changes in loom, 171 in tackler and 3 in loom-e2e.

## What it needs
- An environment in loom for the approval: `main` only, one person as reviewer, and no way past it for administrators.
- Issues: write for the App that puts the proposal on the Task. `tunnel49-loom-finalize` doesn't have it.
- The workflow that checks, waits and signs. It is written by hand, since the factory can't change workflows.

## Changes in order
1. The environment, the App's permission and the workflow, tried on one proposal for loom-e2e.
2. The build reads the proposal from the Task and checks the signature. Changes that wait on `main` are still built from
   there.
3. `propose` puts its proposal on the Task.
4. `openspec/changes/` goes from `main`, once nothing waits there.
