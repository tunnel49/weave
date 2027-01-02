# Decisions for every repo

Read this list when you design a Change, in any repo, before you choose anything. Each line says when a
decision applies and what it is. Open a record when its line fits your Change. The repo you are changing
has its own list too: [loom](https://github.com/tunnel49/loom/tree/main/docs/decisions),
[tackler](https://github.com/tunnel49/tackler/tree/main/docs/decisions),
[dialekt](https://github.com/tunnel49/dialekt/tree/main/docs/decisions).

**Provisional** marks a choice made to move on, without trying it or comparing the options. It holds like
any other, but nobody has checked that it is the best one.

- **Letting a Claude session work on GitHub, or a rule about who wrote a pull request:** sessions have a
  machine user with Write and no more. [0015](0015-sessions-have-their-own-account/adr.md)
- **Protecting a branch, or giving someone a way past a rule:** the organization's rulesets protect every repo,
  and a repo adds only its checks. [0016](0016-merge-rules-for-the-organization/adr.md)
- **Planning who writes some code, or cleaning up what exists:** the factory writes it. By hand only what lets the
  factory write more. [0024](0024-the-factory-writes-the-code/adr.md)
- **Filing an issue, or writing an OpenSpec Change:** it links to what it came from, so that every Change leads back
  to its Idea. [0025](0025-every-change-leads-to-its-idea/adr.md)
- **Opening a pull request, or writing its Task or description:** the Task says what is asked for, the text
  what was delivered, and the code does exactly that. [0028](0028-task-text-and-code-agree/adr.md)
- **Splitting or closing a Story, or writing down how something works:** each repo has one page with its design as it is
  now, and a Story isn't done until that page is right. [0034](0034-each-repo-has-its-current-design/adr.md)
- **Designing a review, or something a person has to check:** people reading code is temporary, and checks take
  over. [0018](0018-reading-code-is-temporary/adr.md)
- **Writing down a principle, or changing the audit:** governance is in Temple, and no repo's instructions quote
  it. [0019](0019-governance-outside-the-repos/adr.md)
- **Provisional. Choosing a language:** Rust for new programs where we can choose, Go in loom and Tackler, and Deno
  for scripts in pipelines. [0032](0032-provisional-prefer-rust/adr.md)
- **Calling a service, reading a setting, or writing a stand-in for a test:** the core has no configuration, adapters
  decide nothing, and what stands in for the outside is kept apart from both.
  [0026](0026-the-core-has-no-configuration/adr.md)
- **Adding a tool, package, action or image that a build fetches:** no npm or npx, Node and Python avoided, and five
  questions about the supply chain. [0029](0029-no-npm-and-what-we-fetch/adr.md)
- **Keeping dependencies up to date, or pinning a version by hand:** Renovate, run by ourselves.
  [0022](0022-renovate-for-dependencies/adr.md)
- **Merging an update of a dependency, or adding a repo to Renovate:** small updates merge without a person where behaviour
  tests have to pass before a merge. [0040](0040-small-updates-merge-by-themselves/adr.md)
- **Provisional. Adding a service, an App or a cloud resource, or describing what a repo holds:** Backstage's
  catalogue format, as files only. [0020](0020-provisional-backstage-catalogue/adr.md)
- **Adding a system, or choosing where its metrics, logs or traces go:** telemetry from every system is available in one
  place, Grafana Cloud, sent there or read where it is. [0039](0039-telemetry-available-in-grafana-cloud/adr.md)
- **Provisional. Asking what we have or what holds for it, or choosing where knowledge or documentation goes:** the
  catalogue is the first step to one knowledge graph, from which what people browse is generated.
  [0037](0037-provisional-catalogue-is-a-first-graph/adr.md)
- **Provisional. Testing Behaviour:** scenarios run straight from the spec, with a small runner of our own.
  [0021](0021-provisional-own-spec-runner/adr.md)
- **Provisional. Changing which issues are on which GitHub Project:** Goals, Themes and Ideas get one of their
  own. [0023](0023-provisional-project-for-direction/adr.md)
- **Adding a setting that differs between organizations or environments, or a GitHub variable:** it goes in
  a file on the protected branch `environment`. [0011](0011-settings-on-environment-branch/adr.md)
- **Using a setting in a second repo, or adding one that several repos use:** it is on weave's branch `environment`, and a job
  takes it by name. [0036](0036-shared-settings-in-weave/adr.md)
- **Giving a workflow a secret, token or key:** it lives in Google Secret Manager, and the job reads it through
  its Google sign-in. [0012](0012-secrets-in-google-secret-manager/adr.md)
- **Proposing a change to a spec, approving a Task, or starting a build:** the Change is in the Task's text, `/approve`
  on the Task has it signed, and the build works from the signed copy. [0035](0035-an-approved-task-is-signed/adr.md)
- **Writing specs, or choosing how changes to them are described or checked:** our own format, for single
  scenarios, with our own check and merge in place of OpenSpec. [0030](0030-our-own-spec-format/adr.md)
- **Writing the test code of a scenario, or a fake for one:** the code under test does the work, test code only sets up
  and looks, and the real thing is used where it's cheap enough. [0038](0038-scenarios-run-the-real-code/adr.md)
- **Needing a sentence that our specification language doesn't have:** it gets a Task of its own first, and a person
  always reads it. [0033](0033-people-read-new-sentences/adr.md)
- **Placing something on Google Cloud, or picking a zone:** what isn't redundant is kept together, in
  `europe-west3`, where Temporal is. [0014](0014-one-region-europe-west3/adr.md)

## Writing a record
A record is for a choice that a later Change would otherwise have to make again. That includes a "no".
It holds one decision, so that it can be replaced alone, in about 200 words at most:

```markdown
# <The decision, as a statement>

**Decided:** <what holds from now on>

**For your Change**
- <what someone designing a Change has to do or leave alone>

**Turned down**
- <option>: <the reason, in a line>

**Look again when** <what would change the answer>

**Evidence:** <date; what was tried, and a link to evidence.md if there is more>
```

- **Each decision has a folder, `NNNN-short-title/`,** with the record in `adr.md`. New records start at
  0011. 0001 to 0010 are kept free, because some of loom's records may move here with their numbers
  ([loom#111](https://github.com/tunnel49/loom/issues/111)).
- **Research goes in `evidence.md` beside it,** if there is any: what was tried, what was found and what
  wasn't tested. It is opened only to question the decision.
- **A choice made without trying it or comparing the options is marked "Provisional".** The word comes first
  in the title and in the list, and after the number in the folder's name: `NNNN-provisional-short-title/`.
  "Look again when" names something that will be noticed, and "Evidence" says that there is none and why the
  choice couldn't wait. Once it has been evaluated, a new record without the word replaces it, also when the
  answer is the same.
- **Its line goes in the list,** starting with when it applies, in the words of someone who doesn't know
  the decision exists.
- **A changed decision is a new record.** The old one gets a first line that links to the new one, and
  leaves the list.
- **From another repo,** name the repo with the number: `weave/ADR-0011`, linked to the file.
