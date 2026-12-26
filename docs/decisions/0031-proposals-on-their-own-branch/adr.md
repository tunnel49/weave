# Proposed specs wait on a branch of their own, and `main` has only the current ones

**Decided:** a proposal is approved by a pull request into the branch `proposals`, which holds only proposals and shares
no history with `main`. The build takes the code and the current specs from `main`, and the proposal from one commit of
that branch. Its pull request shows the specs' own changes and the code. Once it is merged, the proposal is removed from
the branch automatically. The branch's history is the archive.

**For your change**
- Whatever reads a proposal gets it at the commit that the build named at its start.
- The build's pull request links that commit, so `main` leads back to the proposal.
- Nothing is built when a scenario that the proposal changes or removes has another text on `main` than when it was
  approved.
- A decision record or anything else that `main` needs has a pull request of its own.
- Until the branch is in use, a change is approved on `main` as before.

**Turned down**
- Deleting the proposal in the build's pull request: it shows as 83 to 474 deleted lines beside the change.
- Deleting it from `main` after the merge: every build needs a second commit on `main`.
- Leaving it in place, marked as built: old proposals stay where agents take them for current.
- A branch for each proposal: proposals don't see each other.

**The strongest case against:** every step now reads two places, and what may be built rests on the rules of two
branches.

**Look again when** builds often stop because `main` changed while the proposal waited.

**Evidence:** 2026-12-26, [a trial on loom-e2e and real pull requests compared](evidence.md).
