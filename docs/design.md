# How weave works now

weave holds what serves all of our repositories. Its parts don't depend on each other:

| Part | Where | What it does |
|---|---|---|
| Decisions | `docs/decisions/` | Those that bind more than one repository. [Its list](decisions/README.md) says when each applies |
| Site | `site/` | [Presents Weave, and shows every change](../README.md#the-site). `pages.yaml` publishes it |
| Dashboards | `grafana/` | [Grafana reads them from `main`](../README.md#the-dashboards) |
| Updates of dependencies | `renovate/` | [Renovate opens pull requests every Monday](../README.md#updates-of-dependencies) |
| Shared settings | the branch `environment` | [What several repositories use](decisions/0036-shared-settings-in-weave/adr.md) |
| Index of the service catalogue | `crates/catalogue` | Nothing yet. [The Story](https://github.com/tunnel49/weave/issues/142) says what it is for |

The check `ci` formats, lints and tests the Rust code on each pull request. The check `pr-title` reads the pull request's
title and text.

A Task is approved in a comment on it, and `approve-task.yaml` signs a copy of what was approved. The factory doesn't require
that here yet: the label `tunnel49.net/unsigned-tasks` in `catalog-info.yaml` says so.
