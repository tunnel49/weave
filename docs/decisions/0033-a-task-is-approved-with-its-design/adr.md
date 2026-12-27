# A Task and its design are approved together, and the build works from the signed copy

**Decided:** a design is one artifact on its Task's issue, and `main` has only the current specs. A person approves the Task's
title, text and design at once, by letting a waiting workflow run go on. That run signs a copy of all three, and the build
takes its input from that copy, never from the issue.

**For your change**
- The approving run reads the three once, checks the design against `main`, shows them, and waits in an environment where
  only a person can approve. Then it signs with GitHub's attestations, so nobody holds a key.
- The build finds the newest signed copy by the Task's address, and checks that loom's approving workflow on `main` signed it.
  Without one, it doesn't start.
- Anyone may go on editing the issue, to tick a box or add a link. An edit counts only once it is approved.
- A comment on the Task links what was approved, and says when the text on the issue is no longer the same.
- Until this is in use, a change is approved on `main` as before.

**Turned down**
- Refusing to build a Task that was edited after its approval: a ticked box would cost an approval.
- Approving the design alone: the Task's text could change afterwards, and nobody would notice.
- A shared branch for designs, a comment or label as the approval, a key in Cloud KMS: see
  [0031](../0031-proposals-on-the-task/adr.md).

**The strongest case against:** the issue can say something else than what gets built, and a person has to notice the comment.
Reading is also worse than on a pull request, without comments on lines.

**Look again when** something was built that the issue no longer asked for, or a design needs several rounds because
comments were unclear.

**Evidence:** 2026-12-27, [a trial on loom-e2e](evidence.md). A person's approval wasn't tried.
