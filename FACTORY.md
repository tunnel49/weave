# weave

weave holds what serves all of tunnel49's repositories: the decisions that bind several of them, the site, the dashboards,
the updates of dependencies, and the index of the service catalogue.

- `crates/catalogue` gathers the catalogues of our repositories (`catalog-info.yaml` and the files that it points to) into
  one index. `docs/design.md` says how the parts of this repository work.
- Rust. Run the tests with `cargo test --workspace`, and check with
  `cargo clippy --workspace --all-targets -- --deny warnings` and `cargo fmt --all --check`.
- Keep the Rust plain and small, and add no package: we expect to rewrite it.
- GitHub is read through the command `gh`, in one place that decides nothing. All else gets what was read, so that a test
  can give it its own.
- Tests call the code in-process, never a built binary, and never the real GitHub.
- The repo, its logs and what it publishes are public: no secrets or private data, and nothing about a private repository.
