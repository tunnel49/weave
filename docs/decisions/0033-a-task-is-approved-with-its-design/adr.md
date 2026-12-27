# A Task and its design are approved together, once

**Decided:** the approval of [0031](../0031-proposals-on-the-task/adr.md) covers the Task's title and text together with
the proposal on it, which is its design. A person sees both on one page and approves both with one signature. The build
starts from that and from nothing else.

**For your change**
- The approving run reads title, text and proposal once, shows them, and signs exactly those.
- The build refuses when any of the three is another one than was signed. An edit to any of them needs a new approval.
- So nothing writes in a Task's title or text once it is approved. Progress and notes go in comments, or on the pull
  request.
- Until then a Task may be corrected freely, its text as well as its design.

**Turned down**
- Signing the proposal alone: what the Task says it gives could change afterwards, and nobody would notice.
- Two approvals, first the Task and then its design: a design can show that the Task is wrong, and the first
  approval would be void.

**The strongest case against:** a small edit to the text, such as a new link, costs a person another approval, though what
gets built is the same.

**Look again when** approvals are often repeated for edits that change nothing that is built.

**Evidence:** 2026-12-27, [what it changes in the steps of 0031](evidence.md). Signing the three together wasn't tried.
