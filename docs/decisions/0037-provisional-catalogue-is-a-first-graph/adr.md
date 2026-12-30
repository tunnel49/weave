# Provisional: our service catalogue is a first, primitive knowledge graph

**Decided:** each thing in the catalogue is a Markdown page in its own repo, `catalogue/<name>.md`, with facts and named
links in its header. A job gathers the pages of all public repos into one static JSON file, which people search on a web
page and programs read. We don't run Backstage. This replaces [0020](../0020-provisional-backstage-catalogue/adr.md).

**For your Change**
- A new service, App or cloud resource gets its page in the same pull request. Describe what is there, not what is
  planned.
- What holds for a whole repo goes on that repo's page, not in a list of repos elsewhere.
- A decision about one repo reads its page on `main`. The index can be hours old.
- The form and its first version: [loom#1130](https://github.com/tunnel49/loom/issues/1130). Until that is built, the
  files in `catalog/` stand.
- Decision records don't join it yet, so [loom/ADR-0023](https://github.com/tunnel49/loom/blob/main/docs/decisions/0023-decisions-are-read-at-design/adr.md)
  stands.
- Expect a rewrite, and build nothing that makes one hard.

**Turned down**
- Running Backstage: a server and a database to look after, built with npm
  ([0029](../0029-no-npm-and-what-we-fetch/adr.md)).
- Keeping its format: it has no place for the reasons, and decision records, which are Markdown, can't join it.

**The strongest case against:** in our own trial a graph helped agents no more than search did.

**Look again when** decisions, specs or issues are to join the graph, a question needs more than the one file, or
pages are found to be wrong.

**Evidence:** 2026-12-30. One quick trial on our own entries. No other form was tried, and nobody knows yet whether it helps
anyone decide: [what was tried, and what wasn't](evidence.md). Finding out by using it costs less than a study.
