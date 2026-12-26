Replaced by [0032](../0032-provisional-prefer-rust/adr.md), 2026-12-26.

# Provisional: new code is Go, and pipeline scripts are Deno

**Decided:** programs are written in Go. For script-like work in pipelines Deno (TypeScript) is preferred, but
not required. Nothing new is written in Python or bash.

**For your change**
- Use Go unless it is a script around other tools. Then use Deno.
- Python and bash that are left stay until they are replaced. Loom's tests of its setup scripts come first
  ([loom#213](https://github.com/tunnel49/loom/issues/213)).
- Rattle is wanted later, and is no reason to wait
  ([loom#289](https://github.com/tunnel49/loom/issues/289)).

**Turned down**
- Bash: hard to test properly.
- Python: not wanted in the codebase. No other reason was written down.

**Look again when** the first script has been written in Deno, or something we need has no usable library in
Go or Deno.

**Evidence:** 2026-12-11 to 2026-12-22. None: the languages weren't compared, and there is no Deno code yet. It
couldn't wait, because every change has to be written in something.
