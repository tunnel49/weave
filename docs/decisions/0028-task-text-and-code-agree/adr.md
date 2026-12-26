# The Task, the text and the code of a pull request agree

**Decided:** every pull request with code has a Task. The Task, the title and description, and the code say the same,
and no code goes beyond what the Task needs. This is the first real rule of the `audit` check, which
[0019](../0019-governance-outside-the-repos/adr.md) keeps in Temple. Whoever approves a change, or reads later why it
was made, is then never told something else than what the code does.

**For your change**
- Something the Task doesn't need doesn't belong in the pull request.
- When the audit is red, correct whichever of the three is off. There is no way past it.
- A `chore` needs a Task too, which ends the exception for routine maintenance in
  [0025](../0025-every-change-leads-to-its-idea/adr.md).
- A `docs` pull request may go without one. Its text and changes still agree.
- Until a repo requires `audit`, only the person who approves checks this.

**Turned down**
- A check of its own in loom: quicker, but a pull request could swap it for one that always passes
  ([tackler#261](https://github.com/tunnel49/tackler/issues/261)).
- Leaving it to our reviewers: they ask what will break, and don't see the description.

**The strongest case against:** none against the rule, only against how it is enforced. An AI check holds the merge, so
while Claude or the audit is down, nothing merges where the audit is required.

**Look again when** the audit being down has held up work that couldn't wait, or it often stops pull requests in which all three
agree.

**Evidence:** 2026-12-26, [a pull request](https://github.com/tunnel49/weave/pull/60) merged with a change its text left
out, and [a trial](https://github.com/tunnel49/loom/issues/771#issuecomment-8098910839) in which this rule stopped it.
