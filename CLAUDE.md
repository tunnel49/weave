@FACTORY.md

# Working on weave outside the factory

The lines above are all that the factory's own agents get. What follows is for everyone else.

- The code in `crates/` is written by the factory, [Loom](https://github.com/tunnel49/loom). A new package is added to
  `Cargo.toml` by hand first, since the factory's agent can't fetch one. It has to pass
  [the questions on what we fetch](docs/decisions/0029-no-npm-and-what-we-fetch/adr.md).
- How weave works now: `docs/design.md` and `README.md`. A pull request that changes the design updates them.
- Choices and their reasons: `docs/decisions/README.md`. Read the list when you design a Change.
- Pull requests: https://github.com/tunnel49/loom/blob/main/docs/conventions.md
