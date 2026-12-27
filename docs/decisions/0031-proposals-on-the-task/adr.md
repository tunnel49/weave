# A proposed spec lives on its Task's issue, and is built only with a signed approval

The approval covers the Task's title and text too: [0033](../0033-a-task-is-approved-with-its-design/adr.md).

**Decided:** a proposal is one artifact on its Task's issue, and `main` has only the current specs. A person approves it
by letting a waiting workflow run go on. That run signs the exact text, and the build refuses any text without such a
signature.

**For your change**
- A run checks the text against `main`, shows it, and waits in an environment where only a person can approve.
- Once approved, it signs with GitHub's attestations, so nobody holds a key. The signed statement names the repo, the
  issue, the approver and the commit of `main`, and holds the text.
- The build starts only if the signature is from that workflow on loom's `main`, and is for this text, repo and issue. An
  edit needs a new approval.
- The build's pull request links the Task and the approving run. It shows the specs' own changes and the code.
- Until this is in use, a change is approved on `main` as before.

**Turned down**
- A shared branch for proposals: a second place with rules of its own, and an App that merges there to clean up.
- A comment or a label as the approval: neither shows which text was meant, and any program with the person's token can
  write one.
- A key in Cloud KMS: signs as well, but needs a key, grants and an Apply.

**The strongest case against:** reading is worse than on a pull request. Nobody can comment on a line, and no thread
holds the approval back until it is resolved.

**Look again when** a proposal needs several rounds because comments were unclear, or GitHub gets comments on artifacts.

**Evidence:** 2026-12-26, [a trial on loom-e2e](evidence.md). The approval itself wasn't tried.
