# Evidence: secrets live in Google Secret Manager

Open this only to question [the decision](../0012-secrets-in-google-secret-manager.md).

## The question

Encrypted SOPS files on the `environment` branch, with the decryption key as the only repo secret, were
considered first: replacing that key can't replace the secrets.

## Trial, 2026-12-23: SOPS 3.13.3 with age keys

| Tried | Result |
|---|---|
| Decrypt with another key | Fails, so a replaced key swaps nothing in |
| Edit an encrypted value | Decryption fails |
| Replace the file with one made from the public key alone | Accepted: the branch's protection guards the file, SOPS doesn't |
| Open the old file with the old key, after moving to a new key | Opens: a leaked key opens every version in the history |

A key stored as a repo secret can be read by a workflow on any branch. A Google KMS key instead of a stored
one would avoid that, and SOPS supports it. Then both options rest on the same Google sign-in, and what is
left is the difference in upkeep.

| | SOPS with a KMS key | Secret Manager |
|---|---|---|
| Change a value | SOPS and a Google sign-in, then a pull request | A web form |
| Review | Shows that a value changed, not what it is | None; Google logs it |
| Old values | Encrypted, in public history | Can be destroyed |
| Added to a run | The SOPS program | A call to Google's API |

## Which secrets

The Claude token ([loom#210](https://github.com/tunnel49/loom/issues/210)). App keys can go away with
[GitHub's workload federation](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/creating-a-workload-federation-policy-for-a-github-app),
a public preview. The package token goes away if images move to Google's registry
([tackler#227](https://github.com/tunnel49/tackler/issues/227)).

## Not tested

- SOPS with a KMS key.
- Reading from Secret Manager in one of loom's jobs. Tackler's sign-in service already reads one secret there.
