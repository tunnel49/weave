# The rules a change is checked by are kept outside the repo, in Temple

**Decided:** governance has a repo of its own, [temple](https://github.com/tunnel49/temple). A required check,
`audit`, holds pull requests to `main` against it. A repo's instructions to agents follow the rules but don't
quote them. Temple is public.

**For your change**
- Don't copy governance into `FACTORY.md`, `CLAUDE.md`, a prompt or a skill. Write the instruction that follows
  from it.
- A factory agent isn't given temple to read. Its sandbox sees to that, not the repo's visibility.
- A skill may advise. Only the check stops a merge.
- The audit has no rules yet and passes everything, so don't rely on it.

**Turned down**
- A page of principles in loom: every agent would carry it, and a pull request could change the rules it is
  checked by.
- A private temple: chosen first, and changed the same day, since the sandbox keeps agents from it.

**Look again when** the first real rule is written. What the rules are, and in which layers, is open in
[loom#110](https://github.com/tunnel49/loom/issues/110).

**Evidence:** 2026-12-10, reasoning in [loom#110](https://github.com/tunnel49/loom/issues/110) and a trial of the
check ([loom#116](https://github.com/tunnel49/loom/issues/116)).
