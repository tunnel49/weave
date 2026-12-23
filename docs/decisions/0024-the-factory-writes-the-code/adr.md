# The factory writes the code

**Decided:** code in every repo is written by the factory, from an approved change. Code is written by hand only
when it lets the factory write more. In the end the factory has also rewritten everything written before it.

**For your change**
- Design it so that the factory can build it: one small change, whose tasks its agent can do in the sandbox.
- If the factory can't build it yet, first make the change that lets it, and write by hand only what is still
  left.
- Still written by hand: workflow files ([loom#462](https://github.com/tunnel49/loom/issues/462)) and Tackler's
  OpenTofu.
- Don't polish old code. A clear spec for it is worth more, since that is what its rewrite is checked against.
- People still approve the design and the pull request, as
  [0016](../0016-merge-rules-for-the-organization/adr.md) says.

**Turned down**
- Writing by hand whenever that is quicker: the factory's gaps then stay hidden, and what it can build doesn't
  grow.

**Look again when** something that can't wait is held up by what the factory can't build.

**Evidence:** 2026-12-23, a choice of direction. What the factory could and couldn't build is counted in
[loom#453](https://github.com/tunnel49/loom/issues/453).
