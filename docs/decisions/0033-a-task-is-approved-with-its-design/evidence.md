# Evidence: the signed copy of a Task and its design

2026-12-27. It builds on [the evidence of 0031](../0031-proposals-on-the-task/evidence.md), which holds but for what is here.

## Where the copy is
In the signed statement itself, which GitHub keeps with the repo. 0031 filed it under the hash of the text, so a build could
find it only with exactly that text, and any edit on the issue hid it. Filed under the Task's address, such as
`tunnel49/loom#839`, it is found whatever the issue says now.

## What was tried
[A run on loom-e2e](https://github.com/tunnel49/loom-e2e/actions/runs/52074449845) signed two copies for one Task, the second
with a design of 163,631 characters. Our longest had 158,518. Then a job that can't read issues looked for them:

| Question | Seen |
|---|---|
| Does `gh attestation verify` find a copy by the address alone? | Yes, both, each with the time it was signed |
| Is the newest one whole? | Yes, title, text and design |
| What about a Task that nobody approved? | Refused |

**Not tried:** a person's approval, and the comment on the Task.

## What changes in the steps of 0031
The numbers are those of [How it goes](../0031-proposals-on-the-task/evidence.md#how-it-goes).

| Step | Then |
|---|---|
| 1, 2 | As they are |
| 3 | The run reads and shows the Task's title and text too |
| 4 | A comment can have the Task's text corrected, and not only the design |
| 5 | The run signs the copy under the Task's address, comments on the Task, and starts the build |
| 6 | The build reads the newest copy and nothing of the issue's text. It still compares the scenarios with `main` |
| 7 | As it is |

**Taking an approval back** isn't done by editing the issue, since an older copy stays valid. The Task is closed, or something
else is approved. So the build also looks whether the Task is open.

**When the issue has moved on:** an edit of the title or text starts a workflow, which compares them with the copy and
updates the comment. Ticked boxes don't count as a difference. An edit of the design starts nothing, so that is compared
when a build or a new approval starts.

**In loom,** `build/task.go` and `internal/prepare` read the copy in place of the issue, and every step of one build gets the
same copy.

**Who wrote the issue last** then no longer matters for the build. Today a step takes only an issue that someone with Write was
the last to write ([loom/ADR-0007](https://github.com/tunnel49/loom/blob/main/docs/decisions/0007-operators-role/adr.md)). The steps
before the approval still need a rule. That is a change to loom's record, and isn't decided here.
