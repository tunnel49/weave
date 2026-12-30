# Provisional: our service catalogue is a first, primitive knowledge graph

**The direction:** in principle all knowledge in the system becomes part of one knowledge graph. All documentation that
people browse is generated from the graph, and is never its source.

**Decided:** the service catalogue is the first step. The entities that each repo keeps in its `catalog-info.yaml` and
`catalog/` are the graph's entries, in Backstage's format ([0020](../0020-provisional-backstage-catalogue/adr.md)). A job
gathers those of all public repos into one static JSON file, which programs read, and from which a web page is
generated for people. We don't run Backstage.

**For your Change**
- What holds for a whole repo is a label in that repo's catalogue, not a list of repos elsewhere.
- To correct what the web page says, change the entity. The page itself is never edited.
- A decision about one repo reads that repo's files on `main`. The index can be hours old.
- The index, the command that makes it and its page are in weave, since they serve every repo:
  [weave#142](https://github.com/tunnel49/weave/issues/142).
- Decision records don't join it yet, so
  [loom/ADR-0023](https://github.com/tunnel49/loom/blob/main/docs/decisions/0023-decisions-are-read-at-design/adr.md) stands.
- Expect a rewrite, and build nothing that makes one hard.

**Turned down**
- Running Backstage: a server and a database to look after, built with npm
  ([0029](../0029-no-npm-and-what-we-fetch/adr.md)). An index can be static.
- A format of our own. We aren't tied to Backstage's, but it is familiar, widely used and probably the most suitable
  source for a graph that we have so far. Changing it takes a proper look at what else there is.

**The strongest case against:** in our own trial a graph helped agents no more than search did.

**Look again when** decisions, specs or issues are to join the graph, a question needs more than the one file, or
entries are found to be wrong.

**Evidence:** 2026-12-30. One quick trial on our own entries. Nobody knows yet whether it helps anyone decide:
[what was tried, and what wasn't](evidence.md). Finding out by using it costs less than a study.
