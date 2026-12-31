# A scenario runs the real code, and its test code only sets up and looks

**Decided:** the code under test does what a scenario checks. Test code puts in place what was there before and looks
at what is there after, and never does the work itself. The real thing is used where it is cheap enough, such as files
in a temporary folder, and otherwise a fake that behaves like it
([0026](../0026-the-core-has-no-configuration/adr.md)).

**For your Change**
- Test code never makes up a part of the outcome, not even the text that "stays as it was" after an error.
- If test code would have to write or delete what the code only returned, move that step into the code the
  scenario reaches.
- A map of names and texts is a fake only if the code under test writes and deletes in it, as on the real thing.

**Turned down**
- Text that the test code edits into the outcome: the test then does the work, and the scenario proves nothing.
- A fake everywhere: [Google prefers the real implementation](https://abseil.io/resources/swe-book/html/ch13.html)
  where it is fast, deterministic and simple to set up.

**The strongest case against:** [Google's small tests](https://abseil.io/resources/swe-book/html/ch11.html) may not
touch the disk, because it is a main source of slow and flaky tests, and real files can also differ between machines.

**Look again when** scenarios that use the real thing turn out slow or flaky.

**Evidence:** 2026-12-31. Nothing tried. Raised by
[dialekt#122](https://github.com/tunnel49/dialekt/issues/122), whose scenarios would have the test code do a deletion, and
[dialekt#124](https://github.com/tunnel49/dialekt/issues/124), where "writes nothing" passed whatever the command did.
