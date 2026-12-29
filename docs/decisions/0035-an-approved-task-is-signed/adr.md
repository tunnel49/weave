# A person approves a Task, and builds work from a signed copy of it

**Decided:** a Task's own text holds its Change. A person approves the Task by letting a waiting workflow run go on. That
run signs a copy of the title and text, and what builds the Task takes its input from the newest signed copy.

**For your Change**
- One workflow in loom approves for every repo. It waits in an environment where only a person can approve, and it refuses
  to sign when nobody did.
- The copy is filed under the Task's address and says who approved. Count a signature only if it comes from that
  workflow on `main`.
- A Task can still be edited. An edit counts once it is approved.
- ci puts the signed Change into `main`'s specs itself, and refuses a pull request with any other text there.
- Until a repo has this in use, a design is approved as before.

**Turned down**
- The proposal as a file of its own on the Task: a second text to keep in step, and GitHub's app didn't show it.
- Refusing a Task that was edited after its approval: a ticked box would cost an approval.
- Signing with the person's GPG key: GitHub has only the public half, so the workflow would need the private key.

**The strongest case against:** the workflow signs, not the person. So the signature is as strong as the login on GitHub
and the settings around the workflow. It is good enough to start with, and
[loom#1068](https://github.com/tunnel49/loom/issues/1068) is about the next version.

**Look again when** loom#1068 is designed, or something was built that the Task no longer asked for.

**Evidence:** 2026-12-27, [trials on loom-e2e](evidence.md). A person's approval is tried next.
