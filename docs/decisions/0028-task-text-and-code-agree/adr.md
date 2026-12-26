# The Task, the text and the code of a pull request agree

**Decided:** the Task says what is asked for, the text says what was delivered, and the code does exactly that. Whoever
approves a change, or later reads why it was made, is then never told something else than what the code does. Temple's
`audit` checks it, as its first rule ([0019](../0019-governance-outside-the-repos/adr.md)).

**For your change**
- A pull request with code closes a Task, a `chore` too, which ends the exception in
  [0025](../0025-every-change-leads-to-its-idea/adr.md). A `docs` one may go without, but its text and changes still
  agree.
- The text tells every change in behaviour.
- A change that the Task needs but doesn't mention is fine, as long as the text tells it.
- A change that the Task doesn't need is left out, even if the text tells it.
- When the audit is red, correct whichever of the three is off.
- Until a repo requires `audit`, whoever approves checks this.

**Turned down**
- A check in loom: a pull request could swap it for one that always passes
  ([tackler#261](https://github.com/tunnel49/tackler/issues/261)).
- Leaving it to our reviewers: they ask what will break, and don't see the text.

**The strongest case against:** none against the rule. Enforcing it means that nothing merges while Claude or the audit
is down.

**Look again when** that has held up urgent work, or the audit often stops pull requests in which all three agree.

**Evidence:** [weave PR 60](https://github.com/tunnel49/weave/pull/60) was merged with a needed change that its text
didn't tell. In [a small trial](https://github.com/tunnel49/loom/issues/771#issuecomment-8098910839) the rule stopped it
3 of 3 times, and passed it 2 of 2 times once the text told it.
