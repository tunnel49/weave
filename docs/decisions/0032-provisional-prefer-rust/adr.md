# Provisional: new programs are in Rust where we can choose

**Decided:** Rust is preferred for new programs. Go stays where infrastructure makes it the convenient choice, as
in loom and Tackler. Scripts in pipelines are still Deno. This replaces
[0017](../0017-provisional-go-and-deno/adr.md).

**For your change**
- A new program in a repo of its own is in Rust. The first is [dialekt](https://github.com/tunnel49/dialekt).
- New code in loom and Tackler is in Go, like the code around it.
- Don't rewrite anything because of this record.
- For a script around other tools, Deno (TypeScript) is preferred, but not required.
- Write nothing new in Python or bash. What is left of them stays until it is replaced.
- Rattle is still wanted later, and no reason to wait ([loom#289](https://github.com/tunnel49/loom/issues/289)).

**Turned down**
- Go for every program: it was chosen because infrastructure tools are in Go. Rust can be formally verified, and has
  much better support for mutation testing.

**The strongest case against:** we get a second language to keep tools for, and a Rust program can't call loom's or
Tackler's code directly.

**Look again when** dialekt is in use, or verification and mutation testing turn out to give us little.

**Evidence:** 2026-12-26. We have no program in Rust yet, only a small trial reader for dialekt, written in both
languages. Verification and mutation testing aren't shown to work on our code yet, and the factory's image has no Rust.
It couldn't wait, because dialekt has to be started in some language.
