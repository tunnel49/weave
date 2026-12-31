# What several repos use is set in weave

**Decided:** a setting that a repo needs from outside itself is on the branch `environment` of weave. One that only
its own repo uses stays on that repo's own ([0011](../0011-settings-on-environment-branch/adr.md)).

**For your Change**
- A job takes each shared setting by name, with loom's action `settings` and its inputs `from: weave` and `names`. It gets
  no other line of the file, and stops when one is missing.
- When a second repo starts to use a setting, it moves to weave.
- weave is public, so it can name a secret and never holds one. Secrets stay in Google Secret Manager
  ([0012](../0012-secrets-in-google-secret-manager/adr.md)).

**Turned down**
- All settings in weave: one mistake there would stop builds and Applies as well, and each change could void a plan that waits
  for its Apply in tackler.
- Shared settings in loom: it is the factory, and what serves every repo isn't its own.
- A copy in each repo: they drift apart.

**The cost:** a job that reads from both needs the action twice.

**Look again when** most jobs read from both.

**Evidence:** 2026-12-29, every setting and who reads it: [weave#119](https://github.com/tunnel49/weave/issues/119).
