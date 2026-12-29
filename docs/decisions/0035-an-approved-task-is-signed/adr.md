# A Task is approved in a comment, and builds work from a signed copy of it

**Decided:** a Task's own text holds its Change. A comment pinned to the Task shows `/approve` with a checksum of the
title and text. Whoever approves quotes that comment. A workflow in loom signs a copy, with who approved and their role.
What builds the Task takes its input from the newest signed copy. Whether an approval counts is checked there.

**For your Change**
- Signing is the same step for a person, an agent and an App. Don't build one that needs a person every time.
- Who counts is one rule, shared by builds and ci. It can change without touching the signing. For now it is an admin or
  maintainer of the repo.
- Count a signature only if its certificate names loom's `approve-task.yaml` on `main`.
- A Task can still be edited. An edit counts once it is approved, and gives another checksum.
- ci puts the signed Change into `main`'s specs itself, and refuses a pull request with any other text there.
- Until a repo has this in use, a design is approved as before.

**Turned down**
- A run that waits in a GitHub environment for a reviewer: only people and teams can be one.
- `/approve` alone: it doesn't say which text was read. Refusing an edit in the last ten minutes only made people wait.
- Starting the workflow by hand: the approver doesn't see the text there.
- The proposal as a file of its own on the Task: a second text to keep in step.
- Refusing a Task that was edited after its approval: a ticked box would cost an approval.
- Signing with the person's GPG key: GitHub has only the public half, so the workflow would need the private key.

**The strongest case against:** the workflow signs, not the approver. So the signature is as strong as the login on GitHub.
And a build that forgets to check the role would take anyone's approval.
[loom#1068](https://github.com/tunnel49/loom/issues/1068) is about the next version.

**Look again when** loom#1068 is designed, or something was built that the Task no longer asked for.

**Evidence:** 2026-12-29, [the first Task signed in a comment, and trials on loom-e2e](evidence.md).
