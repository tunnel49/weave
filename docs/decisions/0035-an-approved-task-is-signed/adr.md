# A Task is approved in a comment, and builds work from a signed copy of it

**Decided:** a Task's Change stands in one artifact on its issue, and nothing in the issue's text counts as one. A comment
pinned to the Task shows `/approve` with a checksum of the title, the text and the Change. Whoever approves quotes that
comment. A workflow in loom signs a copy, with who approved and their role. What builds the Task takes its input from the
newest signed copy. Whether an approval counts is checked there.

**For your Change**
- Signing is the same step for a person, an agent and an App. Don't build one that needs a person every time.
- Who counts is one rule, shared by builds and ci. It can change without touching the signing. For now it is an admin or
  maintainer of the repo.
- Count a signature only if its certificate names loom's `approve-task.yaml` on `main`.
- The artifact is named `Change` and holds files only. The text links it, and says what changes and why.
- GitHub starts nothing when an artifact is edited. Whoever edits one starts the approving workflow for that Task.
- A Task can still be edited. An edit counts once it is approved, and gives another checksum.
- ci puts the signed Change into `main`'s specs itself, and refuses a pull request with any other text there.
- Until a repo has this in use, a design is approved as before.

**Turned down**
- A run that waits in a GitHub environment for a reviewer: only people and teams can be one.
- `/approve` alone: it doesn't say which text was read. Refusing an edit in the last ten minutes only made people wait.
- Starting the workflow by hand: the approver doesn't see the text there.
- The Change in the Task's text, between its examples: what counts is easy to miss
  ([loom#1107](https://github.com/tunnel49/loom/issues/1107)).
- Refusing a Task that was edited after its approval: a ticked box would cost an approval.
- Signing with the person's GPG key: GitHub has only the public half, so the workflow would need the private key.

**The strongest case against:** the workflow signs, not the approver. So the signature is as strong as the login on GitHub.
And a build that forgets to check the role would take anyone's approval.
[loom#1068](https://github.com/tunnel49/loom/issues/1068) is about the next version.

**Look again when** loom#1068 is designed, or something was built that the Task no longer asked for.

**Evidence:** 2026-12-29, [the first Task signed in a comment, and trials on loom-e2e](evidence.md).
