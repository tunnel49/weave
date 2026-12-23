# Weave

Weave is the whole project. This repo holds the decisions that bind more than one of its repos:

- [loom](https://github.com/tunnel49/loom): the factory, where issues go in and reviewed pull requests come out
- [tackler](https://github.com/tunnel49/tackler): the Google Cloud organization and GitHub, as code
- [temple](https://github.com/tunnel49/temple): governance

## What belongs here
A decision belongs here when more than one repo has to follow it, such as where settings and secrets
live. The records are listed in [docs/decisions](docs/decisions/README.md).

A decision about one codebase stays in that repo's own `docs/decisions/`, even if others may find it
interesting. Tackler keeping its own GitHub provider is an example. Code, workflows and settings don't
belong here either.

The repo is public. Changes follow
[loom's conventions](https://github.com/tunnel49/loom/blob/main/docs/conventions.md).
