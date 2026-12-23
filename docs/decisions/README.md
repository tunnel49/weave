# Decisions for every repo

Read this list when you design a change, in any repo, before you choose anything. Each line says when a
decision applies and what it is. Open a record when its line fits your change. The repo you are changing
has its own list too: [loom](https://github.com/tunnel49/loom/tree/main/docs/decisions),
[tackler](https://github.com/tunnel49/tackler/tree/main/docs/decisions).

**Provisional** marks a choice made to move on, without trying it or comparing the options. It holds like
any other, but nobody has checked that it is the best one.

- **Adding a setting that differs between organizations or environments, or a GitHub variable:** it goes in
  a file on the protected branch `environment`. [0011](0011-settings-on-environment-branch/adr.md)
- **Giving a workflow a secret, token or key:** it lives in Google Secret Manager, and the job reads it through
  its Google sign-in. [0012](0012-secrets-in-google-secret-manager/adr.md)
- **Provisional. Writing specs, or choosing how changes are described:** OpenSpec stays for now, and no more is
  tied to it than needed. [0013](0013-provisional-keep-openspec/adr.md)
- **Placing something on Google Cloud, or picking a zone:** what isn't redundant is kept together, in
  `europe-west3`, where Temporal is. [0014](0014-one-region-europe-west3/adr.md)

## Writing a record
A record is for a choice that a later change would otherwise have to make again. That includes a "no".
It holds one decision, so that it can be replaced alone, in about 200 words at most:

```markdown
# <The decision, as a statement>

**Decided:** <what holds from now on>

**For your change**
- <what someone designing a change has to do or leave alone>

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
