# Evidence: a Task's signed copy

It builds on [the evidence of 0031](../0031-proposals-on-the-task/evidence.md), which says how an approval compares with
one on a pull request, and why GitHub's attestations sign and not a key in Google Cloud. That holds here too.

## What was tried
2026-12-27, in [a run on loom-e2e](https://github.com/tunnel49/loom-e2e/actions/runs/52074449845). It signed two copies for
one Task, filed under the Task's address. Then a job that can't read issues looked for them with `gh attestation verify`:

| Question | Seen |
|---|---|
| Is a copy found by the address alone? | Yes, both, each with the time it was signed |
| Is the newest one whole? | Yes, also with 163,631 characters |
| What about a Task that nobody approved? | Refused |

2026-12-29, with the first Task that was really approved this way,
[dialekt#93](https://github.com/tunnel49/dialekt/issues/93). The approver quoted the pinned comment, and
[the run](https://github.com/tunnel49/dialekt/actions/runs/52616788151) signed it:

| Question | Seen |
|---|---|
| Does a quote on GitHub hold the line with the checksum? | Yes, in a code block, as in the comment |
| How long does it take? | 46 seconds until the pinned comment says who approved |
| Is the copy the approved text? | Yes, its checksum is that of the title and text |
| Does a job with its own token find the copy? | Yes, in the Task's own repo |

**Not tried:** an approval by an App or by somebody without the right role, and ci's comparison.

## What is known about comments
- GitHub runs the workflow from `main` for a new comment. In loom, comments by an App and by the account of Claude's
  sessions have started such runs. A comment made with a job's own token starts none.
- The text can change while somebody reads it. So the comment names it by its checksum, and nothing is signed when the text
  has another one by then. The pinned comment says when the text was last edited.
- The checksum is a whole SHA-256. With a short one, somebody could prepare two texts that share it.
- A comment can be edited by others with Write, so an edited one doesn't count.

## Why it was taken up again
A record like this was closed on 2026-12-27 ([weave PR 82](https://github.com/tunnel49/weave/pull/82)), since designs were
on `main` and each was approved there. Now a design stands in its issue ([0034](../0034-each-repo-has-its-current-design/adr.md)),
where anyone with Write can edit it after the approval.

## What was looked up
2026-12-29, for signing in the person's own name:

- A passkey can sign the hash of a text ([Yubico](https://developers.yubico.com/WebAuthn/Concepts/Using_WebAuthn_for_Signing.html)).
- A sign-in with GitHub gives no signed token for a person
  ([GitHub](https://docs.github.com/en/apps/github-authentication-discovery-endpoints)).
- Sigstore puts the person's email address in a public log
  ([Sigstore](https://blog.sigstore.dev/privacy-in-sigstore-57cac15af0d0/)).
