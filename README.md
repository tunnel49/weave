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

The repo is public. Changes follow
[loom's conventions](https://github.com/tunnel49/loom/blob/main/docs/conventions.md).
