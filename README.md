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
either.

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
([how](https://github.com/tunnel49/weave/issues/85)). `pillars.json` also shows how long the factory worked for each. A dashboard's name in Grafana's addresses is its `metadata.name`.

The repo is public. Changes follow
[loom's conventions](https://github.com/tunnel49/loom/blob/main/docs/conventions.md). The check `pr-title` fails a pull
request that closes no issue, unless its title starts with `chore` or `docs`.
