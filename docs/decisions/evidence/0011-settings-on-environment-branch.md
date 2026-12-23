# Evidence: settings live on a protected `environment` branch

Open this only to question [the decision](../0011-settings-on-environment-branch.md).

## What GitHub offers

| Where a value can live | Who can change it | Review and history |
|---|---|---|
| Repository variable or secret | [Write](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables) | No |
| Variable or secret of a GitHub environment | Admin of the repo | No |
| Organization variable or secret | Organization owner | No |
| File on a protected branch | Whoever gets a pull request approved | Yes |

GitHub [has announced](https://blog.github.com/news-insights/product-news/whats-coming-to-our-github-actions-2026-security-roadmap/)
that Write will stop being enough to manage secrets. The announcement doesn't mention variables.

## What others do

- **Argo CD** [recommends keeping configuration apart from code](https://argo-cd.readthedocs.io/en/stable/user-guide/best_practices/),
  in a repo of its own. An orphan branch gives the same separation without a second repo.
- **Microsoft's Azure landing zones** let the bootstrap's Terraform
  [write the variables](https://github.com/Azure/accelerator-bootstrap-modules/blob/main/modules/github/action_variables.tf).
- **Google's FAST** [generates the workflow with the values in it](https://github.com/GoogleCloudPlatform/cloud-foundation-fabric/blob/master/fast/stages/0-org-setup/assets/workflow-github.yaml),
  which puts one organization's names in the code.
- **GitLab** [warns that variables can be overridden](https://docs.gitlab.com/ci/pipeline_security/).

## Protection

The organization's branch ruleset has the patterns `environment` and `environment/*`
([tackler#118](https://github.com/tunnel49/tackler/issues/118)): a pull request with one approval, no force
push, no deletion. GitHub's API showed those rules on tackler's `environment` branch on 2026-12-23.
`environment*` would be wrong: it stops at a slash and also matches `environment-test`.

## First use

Tackler: [PR 342](https://github.com/tunnel49/tackler/pull/342) added the file and
[PR 343](https://github.com/tunnel49/tackler/pull/343) made the workflows read it. What is left to move:
[tackler#349](https://github.com/tunnel49/tackler/issues/349) and
[loom#393](https://github.com/tunnel49/loom/issues/393).

## Not tested

- Two environments in one repo.
- Moving from `environment` to `environment/<name>`, which means renaming a branch that can't be deleted.
