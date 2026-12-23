# The organization sets the merge rules, and a repo adds its own checks

**Decided:** rulesets for the whole organization protect every repo's default branch: a pull request with an
approval, squash merges, linear history, conversations resolved, no deletion or force push. Release tags can't
be moved or deleted. Nobody has a standing way past these rules.

**For your change**
- A new repo is protected from the start. Don't repeat these rules in it.
- A repo's own ruleset holds only what it needs on top, mainly its required checks. It is set in Tackler's
  `config/github/rulesets.yaml`.
- An exception for a person or a session has an end time.
- The approval is in a ruleset of its own, so that an App that only merges can be let past it in factory
  repos ([weave#38](https://github.com/tunnel49/weave/issues/38)).

**Turned down**
- The same rules in each repo: a repo that nobody has set up would have none.
- A standing bypass for the owner: it was there while sessions acted as the owner
  ([0015](../0015-sessions-have-their-own-account/adr.md)).
- One required check for every repo, for now: most repos have no ci, and it isn't settled how such a check can
  be trusted ([tackler#261](https://github.com/tunnel49/tackler/issues/261)).

**Look again when** tackler#261 has an answer.

**Evidence:** 2026-12-14 to 2026-12-23, from GitHub's documentation and the rules that were live
([tackler#118](https://github.com/tunnel49/tackler/issues/118)).
