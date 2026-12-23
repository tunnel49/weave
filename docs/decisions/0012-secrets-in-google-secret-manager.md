# Secrets live in Google Secret Manager, read without a stored key

**Decided:** a workflow's secret lives in Google Secret Manager. The job reads
it through its Google sign-in, so GitHub stores neither the secret nor a key to it.

**For your change**
- First look for a way to need no secret: sign in with the job's own identity, as with Google, and as
  GitHub Apps now allow.
- Tackler declares the secret and which jobs may read it: one GitHub environment, on `main` only. The value
  is entered by hand and is never in code or state.
- Read it with a call to Google's API. Don't add an action for it.

**Turned down**
- GitHub secrets on the repo or the organization: any branch's workflow can read them.
- SOPS files on the `environment` branch: a tool more for one or two secrets, and old encrypted values stay
  in public history.

**The cost:** a run depends on one more Google service.

**Look again when** there are many secrets, or a repo needs them without Google.

**Evidence:** 2026-12-23, [a trial of SOPS](evidence/0012-secrets-in-google-secret-manager.md).
