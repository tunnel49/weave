# Evidence: one approval for a Task and its design

2026-12-27. A Task comes out of a Story and is discussed and corrected until a person approves it. The code comes out of
the Task, and doesn't change it. So there is one point between the two, and what is approved there is all that the code
starts from.

## What was tried, and what wasn't
[The trial of 0031](../0031-proposals-on-the-task/evidence.md) signed a proposal's text and refused an edited one. The
same way of signing takes any text. Not tried: a text that holds the Task's title and text too, and a person's approval.

## What changes in the steps of 0031
The numbers are those of [How it goes](../0031-proposals-on-the-task/evidence.md#how-it-goes).

| Step | Then |
|---|---|
| 1, 2 | As they are. The proposal is written from the Task's text, so an edit of the text sends it back here |
| 3 | The run reads the Task's title and text together with the proposal, and shows all three |
| 4 | The person approves all, or rejects and comments. A comment can have the Task's text corrected, and not only the proposal |
| 5 | The run signs one text, made of the three |
| 6 | The build makes that text again from the issue, and checks the signature against it |
| 7 | As it is |

The signed statement holds all of it, so what was approved can still be read after a later edit.

**What reads the proposal** in loom reads the Task beside it: `build/task.go` before a build, and `internal/prepare` when it
lays out what the agent sees. The agent that builds still gets the proposal and not the Task's text.

## What else it touches
- **Edits by programs.** Nothing in loom's flows may edit an approved Task. Labels, fields, the board and comments aren't
  signed, so they stay free.
- **Who wrote the issue last.** Today a step takes only an issue that someone with Write was the last to write
  ([loom/ADR-0007](https://github.com/tunnel49/loom/blob/main/docs/decisions/0007-operators-role/adr.md)). A session has
  Write too, so that is no person's approval. For the build, this approval could take that rule's place. The steps before
  it still need a rule. That is a change to loom's record, and isn't decided here.
