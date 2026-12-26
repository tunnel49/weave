# The Task, the text and the code of a pull request agree

**Decided:** every pull request with code has a Task. The Task, the pull request's title and description, and the code
say the same, and no code goes beyond what the Task needs. A check in ci holds the merge until that is so. It is
required from its first day in each repo it comes to: weave first, then loom, loom-e2e and temple. tackler is decided by
itself.

**For your change**
- Something the Task doesn't need gets a Task and a pull request of its own, however small it is.
- When the check is red, put right whichever of the three is off. There is no way past it.
- A `chore` needs a Task too. This replaces the exception for routine maintenance in
  [0025](../0025-every-change-leads-to-its-idea/adr.md). Tasks that keep dependencies and tools current go under
  [weave#68](https://github.com/tunnel49/weave/issues/68), any other chore under the Story it serves.
- Without a Task, as a `docs` pull request may be, the text and the code still agree.

**Turned down**
- Leaving it to the reviewers we have: they ask what will break, and aren't shown the description.
- A trial period in which the check holds nothing: a right red could then be ignored.
- GitHub's required workflows for the whole organization: they don't run again when a description is edited.

**Look again when** the check often stops pull requests in which all three agree.

**Evidence:** 2026-12-26, [weave PR 60](https://github.com/tunnel49/weave/pull/60) merged with a change its text left
out. A question that compares the three stopped it in 3 of 3 tries
([trial](https://github.com/tunnel49/loom/issues/771#issuecomment-8098910839)).
