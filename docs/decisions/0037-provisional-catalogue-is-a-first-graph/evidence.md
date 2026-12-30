# Evidence: what the first knowledge graph rests on

2026-12-30. This is a starting point, chosen quickly and on purpose.

## Tried
A script turned the 31 catalogue entries of loom, tackler and temple into pages, and made an index of them.

- The index had 60 links, none leading nowhere, and was 13 KB. A browser can load and search that without a database.
- It answered which things need Tackler's key ring, also through others (six), and which Apps may administer repositories
  (three).
- Five entries needed another name, because Backstage let two kinds of entity share one.
- 79 decision records were scanned for the names of catalogue entries. Nothing useful was found: the only matches were the
  word "weave". So links between decisions and things have to be written; they can't be read out of today's text.

## Not explored
- **Other forms.** RDF with a query language, a graph database and an embedded database were thought of, not tried.
- **The Open Knowledge Format.** [Version 0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md)
  was read. It is also Markdown with a header that needs only `type`, but its links have no kind, and it still makes
  breaking changes. Whether our pages pass as it wasn't checked.
- **Whether anyone decides better with it,** a person or an agent.
- **The web page, and reading the pages from GitHub.** Neither is built.
- **More than 31 things,** and more kinds than a catalogue has: decisions, specs, issues, domain knowledge.

## Known weaknesses
- **Nothing keeps a page true.** Today's catalogue lacks two Apps that have a workflow each, and nobody had noticed.
- **A fact has no source and no date** beyond its file's history in git.
- **Only public repos** are in it.
- **The names of facts and links are free.** Two repos can name the same fact differently.

## What speaks against a graph
In a trial of 2026-12-23 ([weave#27](https://github.com/tunnel49/weave/issues/27)), agents planned ten changes on a copy of
loom and tackler. They noticed 90% of the earlier decisions with a graph of all links, and 93% without it, when they were
told to look in issues and pull requests. The advice then was not to build one.

That trial was about finding what was once decided. This graph is for something narrower: exact answers about what
exists and what holds for it, which so far have been lists in loom's code. It doesn't show that a graph of everything would
pay off.
