Replaced by [0030](../0030-our-own-spec-format/adr.md), 2026-12-26.

# Provisional: OpenSpec stays for now

**Decided:** specs and changes to them are written with OpenSpec, as today, while other parts of the factory
are changing. It is there for what it does, and can be replaced.

**Why:** a ready-made way of writing specs is much cheaper to start with, and it gives a baseline to improve
on. The factory as a whole is our own, but that doesn't mean every piece has to be made by hand.

**What we take from it is thin:** the folders, a Change that holds only what differs, and the commands that
check and archive it. No Step of the factory uses its skills. How scenarios are written and run is a choice of
its own ([0021](../0021-provisional-own-spec-runner/adr.md)), and can outlive OpenSpec.

**For your Change**
- Describe a change in Behaviour as an OpenSpec Change, as the repo's `openspec/config.yaml` says.
- Don't tie more to OpenSpec than needed. Code that reads scenarios or tasks needs only their Markdown, and
  knows OpenSpec's folders in one place.
- Don't replace or work around it as part of another Change. That is a decision of its own.

**Turned down**
- Replacing it now: every part would shift at once, and it would be hard to tell what caused a problem.
- Keeping Changes out of the code repo, on issues or in a repo of their own
  ([loom#225](https://github.com/tunnel49/loom/issues/225)): needs a sync of our own, or a part of OpenSpec
  that is in beta. We live with the archived Changes in the repo.

**The strongest case against:** Hyper-Agentic Engineering counts the specification as part of a team's
[machinery](https://hyperagentic.org/#machinery), which is "unique to a system". Every team builds its own,
"rather than relying on a predefined harness, spec-driven toolkit or skills framework". Elsewhere it says that
["no one design fits every team"](https://hyperagentic.org/#proving-the-process-before-assuming-it-can-be-trusted).
By that view OpenSpec brings a shape that suited others, and we adopted it without measuring. We agree that
each part is measured before and after a change, and kept only if it helps. They also say that before there
is a baseline, judgement is all you have, and to say so. This record does.

**What would change our mind:** the same Tasks, built from specs in a form of our own, come out right more
often or at less cost.

**Look again when** the factory builds loom's own Tasks routinely with the
[work package](https://github.com/tunnel49/loom/issues/388) and Temporal in place, or when one of those has
to work around OpenSpec.

**Evidence:** 2026-12-23. None: OpenSpec wasn't compared with another tool or with doing without. That
comparison would have held up the parts that are changing now.
