# Renovate keeps dependencies up to date, run by ourselves

**Decided:** [Renovate](https://docs.renovatebot.com/) proposes updates of dependencies in every repo. It runs in
this repo's Actions, for all of them, with a GitHub App of its own
([weave#113](https://github.com/tunnel49/weave/issues/113)).

**For your Change**
- Don't turn on Dependabot's version updates in a repo.
- A version pinned by hand, with its checksum, is written so that a pattern can find both.
- Which of its pull requests merge without a person is in [0040](../0040-small-updates-merge-by-themselves/adr.md).
- Every new release waits 7 days. An urgent security fix is made by hand, and may skip the wait
  ([conventions](https://github.com/tunnel49/loom/blob/main/docs/conventions.md#new-dependencies)).
- Its App needs a way to sign in that follows [0012](../0012-secrets-in-google-secret-manager/adr.md).

**Turned down**
- Dependabot: it can't update what is pinned by hand, such as OpenTofu's version and checksum.
- Renovate hosted by Mend: an outside App would get write access to our repos.

**Look again when** Dependabot can update such pins, or running it takes more work than it saves.

**Evidence:** 2026-12-14, compared from documentation. Neither was tried.
