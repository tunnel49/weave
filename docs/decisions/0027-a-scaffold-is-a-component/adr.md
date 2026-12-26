# A scaffold is a component of its own, measured by the real thing

**Decided:** a scaffold, such as our stand-in for GitHub, is no test code. It is something that tests use, with a
specification and tests of its own. It is right when it behaves as the real thing does, whatever the code at hand needs.

**For your change**
- Core and scaffold grow separately. Whoever writes the core doesn't change the scaffold. When something is missing, they
  build the rest and say what is needed.
- A change to a scaffold that the real thing confirms needs no person's approval beforehand. What can't be confirmed is
  marked in the pull request. How it is merged stays the same.
- What a scaffold has no scenario for, it refuses.
- Everything uses the latest scaffold. It gets no versions of its own.

**On trial:** the agent that asks for what is missing ([loom#787](https://github.com/tunnel49/loom/issues/787)). The
first requests are met by hand.

**Turned down**
- The code's agent extends the scaffold as it goes: 8 of 58 pull requests in loom did, and then a wrong guess about the
  real thing passes every test.
- Trusting the service's published description alone: it settles form, not meaning. It caught 2 of the 6 faults we have
  seen.

**The strongest case against:** a build that needs something new takes another round, and someone has to look after the
scaffold.

**Look again when** the requests are unclear, or agents write small scaffolds of their own inside their tests.

**Evidence:** 2026-12-26, [loom#786](https://github.com/tunnel49/loom/issues/786). Unknown commits, missing files and
other refusals were tried on the real GitHub. Failures such as an error 500 can't be had on demand.
