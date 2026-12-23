# Renovate keeps dependencies up to date, run by ourselves

**Decided:** [Renovate](https://docs.renovatebot.com/) proposes updates of dependencies in every repo. It runs in
our own Actions with a GitHub App of its own. It isn't built yet
([loom#174](https://github.com/tunnel49/loom/issues/174)).

**For your change**
- Don't turn on Dependabot's version updates in a repo.
- A version pinned by hand, with its checksum, is written so that a pattern can find both.
- It opens pull requests and merges none.
- A new release waits 7 days, unless it fixes a security hole
  ([conventions](https://github.com/tunnel49/loom/blob/main/docs/conventions.md#new-dependencies)).
- Its App needs a way to sign in that follows [0012](../0012-secrets-in-google-secret-manager/adr.md).

**Turned down**
- Dependabot: it can't update what is pinned by hand, such as OpenTofu's version and checksum.
- Renovate hosted by Mend: an outside App would get write access to our repos.

**Look again when** Dependabot can update such pins, or running it takes more work than it saves.

**Evidence:** 2026-12-14, compared from documentation. Neither was tried.
