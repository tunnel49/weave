Replaced by [0037](../0037-provisional-catalogue-is-a-first-graph/adr.md), 2026-12-30.

# Provisional: repos describe themselves in Backstage's catalogue format

**Decided:** what a repo consists of is described in Backstage's own format, without additions to its layout: a
`catalog-info.yaml` in the root that points to `catalog/`, with one file per entity. For now it is files only.

**For your Change**
- A new service, App or cloud resource gets its entity in the same pull request, in a repo that has a
  catalogue.
- Describe what is there, not what is planned.
- Security is stated coarsely, with the labels `tunnel49.net/integrity-tier` and `tunnel49.net/data-class`. A
  GitHub App also states the most it may ever be allowed.
- Nothing reads the files yet. A required check, a scan or a Backstage server is a decision of its own
  ([weave#20](https://github.com/tunnel49/weave/issues/20)).

**Turned down**
- A layout of our own: Backstage has one that is well known.
- Detailed security settings on each entity: too much to keep right.

**Look again when** something is about to read the files, or they are found to be out of date.

**Evidence:** 2026-12-14. None: Backstage wasn't compared with other catalogues. The files are cheap to write and
can be read later, so nothing was gained by waiting.
