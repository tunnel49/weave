# Provisional: OpenSpec stays for now

**Decided:** specs and changes to them are written with OpenSpec, as today, while other parts of the factory
are changing. It is there for what it does, and can be replaced.

**For your change**
- Describe a change in behaviour as an OpenSpec change, as the repo's `openspec/config.yaml` says.
- Don't tie more to OpenSpec than needed. Code that reads scenarios or tasks needs only their Markdown, and
  knows OpenSpec's folders in one place.
- Don't replace or work around it as part of another change. That is a decision of its own.

**Turned down**
- Replacing it now: every part would shift at once, and it would be hard to tell what caused a problem.
- Keeping changes out of the code repo, on issues or in a repo of their own
  ([loom#225](https://github.com/tunnel49/loom/issues/225)): needs a sync of our own, or a part of OpenSpec
  that is in beta. We live with the archived changes in the repo.

**Look again when** the factory builds loom's own Tasks routinely with the
[work package](https://github.com/tunnel49/loom/issues/388) and Temporal in place, or when one of those has
to work around OpenSpec.

**Evidence:** 2026-12-23. None: OpenSpec wasn't compared with another tool or with doing without. That
comparison would have held up the parts that are changing now.
