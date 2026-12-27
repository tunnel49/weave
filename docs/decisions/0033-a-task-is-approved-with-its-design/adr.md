# A Task and its design are approved together, and the build works from the signed copy

**Decided:** a design is one artifact on its Task's issue, and `main` has only the current specs. A person approves the Task's
title, text and design at once, by letting a waiting workflow run go on. That run signs a copy of all three, and the build
takes its input from that copy, never from the issue.

**For your change**
- Only loom's approving workflow on `main` signs, with GitHub's attestations. It waits in an environment where only a
  person can approve.
- The build takes the newest signed copy for the Task. Without one, it doesn't start.
- Anyone may go on editing the issue, to tick a box or add a link. An edit counts only once it is approved.
- A comment on the Task links what was approved, and says when the issue has moved away from it.
- Until this is in use, a change is approved on `main` as before.

**Turned down**
- Refusing a Task that was edited after its approval: a ticked box would cost an approval.
- Leaving boxes and links out of the signature: smaller, and a real edit takes the approval back by itself. But a link can
  carry meaning, and the text could still change halfway through a build.
- Approving the design alone: the Task's text could change, and nobody would notice.
- What [0031](../0031-proposals-on-the-task/adr.md) turned down.

**The strongest case against:** the issue can say something else than what gets built. And nobody can comment on a design's
lines, as on a pull request.

**Look again when** something was built that the issue no longer asked for: leave boxes and links out then. Or when unclear
comments cost a design several rounds.

**Evidence:** 2026-12-27, [a trial on loom-e2e](evidence.md). A person's approval wasn't tried.
