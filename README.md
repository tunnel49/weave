# Settings that several repositories use

This branch holds only settings, no code, and shares no history with `main`. Workflows here and in other
repositories read `settings.env` from it. It has `main`'s protection: every change goes through an approved pull request.
It is public, so it holds no secrets.

A setting that only one repository uses is in that repository's own branch `environment`, such as
[loom's](https://github.com/tunnel49/loom/tree/environment).

A change here starts no run. The next one uses it. Why:
[decision 0011](https://github.com/tunnel49/weave/blob/main/docs/decisions/README.md).
