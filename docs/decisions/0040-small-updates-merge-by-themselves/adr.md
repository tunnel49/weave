# Small updates of dependencies merge once the behaviour tests pass

**Decided:** in a repo whose behaviour tests have to pass before a merge, an update by Renovate merges without a person,
unless it is a new major version. An App of ours approves it by rule, and GitHub merges it once the required checks are
green ([weave#116](https://github.com/tunnel49/weave/issues/116)).

**For your Change**
- It holds for loom, dialekt and loom-e2e. A repo joins once such tests run on its pull requests and are required: in
  `renovate/config.json5`, in the job `approve` of `renovate.yaml`, and with the App installed.
- In weave it holds for Renovate itself alone, at most once a week. `renovate/test` runs each new version of it with our own
  settings before it merges ([weave#168](https://github.com/tunnel49/weave/issues/168)).
- temple lacks such tests, and so does the rest of weave. In tackler a merge is used only after an Apply, so a person decides there.
- Small updates below version 1.0 and of GitHub's actions merge too. Every version still waits 7 days.
- The App is never installed on another repo, and approves nothing but this.
- One that got through and was bad is reverted, and held back in `renovate/config.json5`.

**Turned down**
- Letting Renovate past the approval: nobody would be named as the one who let it in.
- An agent that reviews each update: the tests are the condition. It can be added as a check
  ([loom#1082](https://github.com/tunnel49/loom/issues/1082)).
- loom's `factory-merge`: it is for what the factory built, and refuses workflow files.

**The strongest case against:** ci runs only some workflows, so an action that only the others use merges untested. And
Renovate is tested against a stand-in for GitHub, so a version that the real GitHub refuses merges, and stops all updates
until it is reverted.

**Look again when** a bad update got through, or tackler or a repo without tests gets many updates.

**Evidence:** 2027-01-02, how others do it ([Renovate](https://docs.renovatebot.com/key-concepts/automerge/)) and what the
rule gives for our 13 updates so far, in weave#116. GitHub counts the App's approval: seen the same day on
[dialekt PR 131](https://github.com/tunnel49/dialekt/pull/131).
