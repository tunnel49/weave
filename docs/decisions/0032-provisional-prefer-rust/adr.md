# Provisional: new programs are in Rust where we can choose

**Decided:** Rust is preferred for new programs. Go stays where infrastructure makes it the convenient choice, as
in loom and Tackler. Scripts in pipelines are still Deno. Using several languages pays: agents write all of them well,
so each program gets the one that suits it. This replaces [0017](../0017-provisional-go-and-deno/adr.md).

**For your change**
- A new program in a repo of its own is in Rust, unless another language clearly suits it better. The first is
  [dialekt](https://github.com/tunnel49/dialekt).
- New code in loom and Tackler is in Go, like the code around it.
- A missing library, or an awkward interface to a program in another language, doesn't decide the language. Both can be
  worked around.
- Don't rewrite anything because of this record.
- For a script around other tools, Deno (TypeScript) is preferred, but not required.
- Write nothing new in Python or bash. What is left of them stays until it is replaced.
- Rattle is still wanted later, and no reason to wait ([loom#289](https://github.com/tunnel49/loom/issues/289)).

**Turned down**
- Go for every program: it was chosen because infrastructure tools are in Go. Rust can be formally verified, and has
  much better support for mutation testing.

**The strongest case against:** every language needs its own tools and checks in the factory, and those have to be kept
up to date.

**Look again when** dialekt is in use, or verification and mutation testing turn out to give us little.

**Evidence:** 2026-12-26. We have no program in Rust yet, only a small trial reader for dialekt, written in both
languages. Verification and mutation testing aren't shown to work on our code yet, and the factory's image has no Rust.
That agents write all of these languages well is our judgement, not something we have measured. It couldn't wait, because dialekt has to be started in some language.
