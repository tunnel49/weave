The rule here on sentences that dialekt doesn't know yet is replaced by
[0033](../0033-people-read-new-sentences/adr.md), 2026-12-29.

# Specs and proposals are in our own format, checked and merged by our own code

**Decided:** we stop using OpenSpec. This replaces [0013](../0013-provisional-keep-openspec/adr.md). Specs stay in
`openspec/specs/`. We borrow OpenSpec's way of saying what a proposal adds, changes and removes, but for single
scenarios. [evidence.md](evidence.md) shows the form.

**For your Change**
- A proposal holds only the scenarios that differ. A scenario's name is unique in its spec, and identifies it.
- One piece of Go code merges a proposal into the specs, and no AI takes part. The check runs that same code on
  `main`'s current specs, in memory, and reads the result with [dialekt](https://github.com/tunnel49/loom/pull/766). A
  spec still in prose gets only a check of its structure.
- The check runs while the proposal is written, before a person reads it, and again before the build.
- Where a proposal waits is a decision of its own. Until that is made, it is approved on `main` as today.
- A sentence that dialekt doesn't know yet is listed in the proposal, and the build defines it.
- Until the new code is in use, write Changes as the repo's `openspec/config.yaml` says.

**Turned down**
- Working around OpenSpec: it has no background, compares whole requirements, and its merge gets only bug fixes.
- An agent that merges, as OpenSpec [considers](https://github.com/Fission-AI/OpenSpec/issues/2033): the result could
  differ from what was approved.

**The strongest case against:** others find and fix OpenSpec's faults, and its merge needed many fixes. Ours will have
faults that only we find.

**Look again when** our merge or check needs repeated fixes, or a tool runs scenarios like ours as they stand.

**Evidence:** 2026-12-26, [past merges replayed](evidence.md). The form for scenarios hasn't been tried.
