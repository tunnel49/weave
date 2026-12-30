# Evidence: what the first knowledge graph rests on

2026-12-30. This is a starting point, chosen quickly and on purpose.

## Tried
A script read the 31 entities of loom, tackler and temple as they are, and made one index of them.

- The index had 60 links, none leading nowhere, and was 27 KB. A browser can load and search that without a database.
- It answered which things need Tackler's key ring, also through others (six), and which Apps may administer repositories
  (three).
- 79 decision records were scanned for the names of entities. Nothing useful was found: the only matches were the
  word "weave". So links between decisions and things have to be written; they can't be read out of today's text.

## Not explored
- **Other formats.** Backstage's was kept because it is familiar, widely used and probably the most suitable source
  that we have so far, not because it was compared with others.
- **How other knowledge joins.** Backstage's format has kinds for services and resources, and none for a decision, a spec
  or an issue. Whether it can be stretched to them, or they keep their own form and only the index joins them, is open.
- **Other forms of graph.** RDF with a query language, a graph database and an embedded database were thought of, not
  tried. The
  [Open Knowledge Format 0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md) was
  only read: its links have no kind, and it still makes breaking changes.
- **Generating documentation from a graph,** beyond the catalogue's own web page. Today `docs/design.md` in each repo is
  written by hand ([0034](../0034-each-repo-has-its-current-design/adr.md)), and so are the specs and these records. That
  stands until something replaces it. How, and in which order, isn't worked out.
- **Whether anyone decides better with it,** a person or an agent.
- **The web page, and reading the files from GitHub.** Neither is built.
- **More than 31 things.**

## Known weaknesses
- **Nothing keeps an entry true.** Today's catalogue lacks two Apps that have a workflow each, and nobody had noticed.
- **A fact has no source and no date** beyond its file's history in git.
- **Only public repos** are in it, and most of them have no catalogue yet.
- **An owner is a team on GitHub,** which has no entity, so that link leads out of the graph.

## What speaks against a graph
In a trial of 2026-12-23 ([weave#27](https://github.com/tunnel49/weave/issues/27)), agents planned ten changes on a copy of
loom and tackler. They noticed 90% of the earlier decisions with a graph of all links, and 93% without it, when they were
told to look in issues and pull requests. The advice then was not to build one.

That trial was about finding what was once decided. This graph is for something narrower: exact answers about what
exists and what holds for it, which so far have been lists in loom's code. That a graph of everything pays off is the
direction we chose, not something we have shown.
