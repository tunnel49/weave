# Weave

Weave is the whole project. This repo holds the decisions that bind more than one of its repos:

- [loom](https://github.com/tunnel49/loom): the factory, where issues go in and reviewed pull requests come out
- [tackler](https://github.com/tunnel49/tackler): the Google Cloud organization and GitHub, as code
- [temple](https://github.com/tunnel49/temple): governance

## What belongs here
A decision belongs here when more than one repo has to follow it, such as where settings and secrets
live. The records are listed in [docs/decisions](docs/decisions/README.md).

A decision about one codebase stays in that repo's own `docs/decisions/`, even if others may find it
interesting. Tackler keeping its own GitHub provider is an example. Code and settings don't belong here
either, apart from what serves all the repos: the site, the dashboards, the updates of dependencies and the index
of the service catalogue.

## The site
`site/` is the page that presents Weave: plain HTML and CSS, with no build step. A merge to `main` that
changes it publishes it to https://tunnel49.github.io/weave/. When something on the page starts to work, or
a plan changes, update the page and the date in its footer.

`site/changes/` shows every change on a timeline, from the factory's runs to the merge. It has no data and no
build step: the reader's browser asks GitHub's public API, which answers 60 times an hour without a sign-in.
Opening or refreshing the page takes 2 of those, and 2 searches that GitHub counts apart.

## The dashboards
`grafana/` holds the dashboards of [our Grafana](https://tunnel49.grafana.net), one JSON file each. Grafana reads them
from `main` itself, so a merge changes the dashboard. They show the traces that loom's builds send
([what is in them](https://github.com/tunnel49/loom/blob/main/openspec/specs/runs-in-grafana/spec.md)), and `pillars.json`
and `pillar.json` show the scores of the nine principles, which loom counts once a day
([how](https://github.com/tunnel49/weave/issues/85)). `pillars.json` also shows how long the factory worked for each.
`renovate.json` shows the runs of Renovate, the updates they opened and their warnings, from the log described below. A
dashboard's name in Grafana's addresses is its `metadata.name`.

## Updates of dependencies
"Update · Dependencies" (`.github/workflows/renovate.yaml`) runs [Renovate](https://docs.renovatebot.com/) every day, for the
repos named in `renovate/config.json5`. In each it opens a few pull requests: one with the small updates, one for GitHub's
actions, one per new major version, and one with security fixes. In loom, dialekt and loom-e2e the small updates merge by themselves once
the required checks are green, and so do those of Renovate itself, on Mondays: Renovate switches on auto-merge, and the job
`approve` approves them ([0040](docs/decisions/0040-small-updates-merge-by-themselves/adr.md)). The rest waits for a person. Every new version waits 7 days, a security
fix too: an urgent one is made by hand. **Run workflow** with "Only show what it would do" ticked writes nothing: the run's log
says what it would open.

When a run has ended, its log goes to our Grafana, with a last line on how it ended (`renovate/log.jq`). The key for that is made by
an Apply in [tackler](https://github.com/tunnel49/tackler/blob/main/config/weave/grafana.yaml), and Renovate never gets it.

- **To add a repo**, name it in `renovate/config.json5` and in the workflow, and give it a few files in `renovate/test`.
- **What we rely on is tested** in `renovate/test`: the pinned Renovate runs with our settings on small made-up repositories,
  against a stand-in for GitHub. ci runs it when Renovate's version, its settings or its workflow change. By hand:
  `deno test --allow-all renovate/test`, with Docker running.
- **A tool pinned by hand** is updated when its version and its SHA-256 are on two lines after each other, as `DENO_VERSION` and
  `DENO_SHA256` are in loom, with a comment above them that names its repo on GitHub:
  `# renovate: datasource=github-release-attachments depName=denoland/deno`. Nothing has to be added here.
- **Not updated:** Rust in the agent's image, the images named in Go code, Go in tackler's `install-toolchain`, and what comes
  from npm.
- **Its App** is `tunnel49-weave-renovate`, with the permissions in `renovate/app.json` and no private key. Made once by hand with
  [this filled-in form](https://github.com/organizations/tunnel49/settings/apps/new?name=tunnel49-weave-renovate&url=https%3A%2F%2Fgithub.com%2Ftunnel49%2Fweave&description=Weave%20renovate%3A%20opens%20pull%20requests%20that%20update%20dependencies&public=false&webhook_active=false&checks=read&contents=write&pull_requests=write&statuses=write&vulnerability_alerts=read&workflows=write),
  a policy `weave/renovate` under **Credentials** → **Workload federation** (this repo, `main`, `.github/workflows/renovate.yaml`, the
  events `schedule` and `workflow_dispatch`), and an installation on all repositories. Its client ID is `RENOVATE_CLIENT_ID` in
  [the settings](https://github.com/tunnel49/weave/blob/environment/settings.env) on this repo's branch `environment`.
- **The App that approves** is `tunnel49-weave-approve`, with the permissions in `renovate/approve-app.json` and no private key.
  Made the same way with [this filled-in form](https://github.com/organizations/tunnel49/settings/apps/new?name=tunnel49-weave-approve&url=https%3A%2F%2Fgithub.com%2Ftunnel49%2Fweave&description=Weave%20approve%3A%20approves%20small%20updates%20of%20dependencies%2C%20which%20then%20merge%20once%20their%20tests%20pass&public=false&webhook_active=false&contents=write&pull_requests=write),
  the same policy `weave/renovate`, and an installation on loom, dialekt, loom-e2e and weave only. Its client ID is
  `RENOVATE_APPROVE_CLIENT_ID`.

The repo is public. Changes follow
[loom's conventions](https://github.com/tunnel49/loom/blob/main/docs/conventions.md). The check `pr-title` fails a pull
request that closes no issue, unless its title starts with `chore` or `docs`.
