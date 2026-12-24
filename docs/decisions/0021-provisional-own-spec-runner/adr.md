# Provisional: specs run as tests with a small runner of our own

**The requirement:** a specification that a person can read and a program can run, and that captures behaviour
rather than details. Gherkin's steps, and any alternative to them, are measured against this.

**Decided:** scenarios are written as GIVEN, WHEN and THEN steps and run straight from `spec.md` by `go test`,
with our own runner. Its first version runs its own spec.

**For your change**
- The spec is the test's source. Don't write its scenarios a second time in another file.
- Reuse the steps that exist before you add one, since people review the steps as a language.
- The runner is in loom's `internal/specrun`, with a copy in Tackler. It moves to a repo of its own
  ([loom#304](https://github.com/tunnel49/loom/issues/304)), so don't make a third copy.

**Turned down**
- [godog](https://github.com/cucumber/godog), for now: it reads only `.feature` files, so every scenario would
  need a copy outside `spec.md`, and it adds a dependency.
- Only naming the scenario in a comment above its test: nothing then checks that the test does what the
  scenario says.

**Look again when** another way to write scenarios meets the requirement better than Gherkin, which has its
limits but is clearer to read than a language made for the purpose. Also when the runner needs something that
godog has, or OpenSpec is replaced ([0013](../0013-provisional-keep-openspec/adr.md)).

**Evidence:** 2026-12-18. None beyond reading godog's documentation: it wasn't tried. The quickest way to specs
that run was wanted first ([loom#284](https://github.com/tunnel49/loom/issues/284)).
