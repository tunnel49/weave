# A scaffold is a component of its own, measured by the real thing

**Decided:** a scaffold, such as our stand-in for GitHub, is no test code. It has a specification and tests of its own,
and is right when it behaves as the real thing does.

**For your change**
- Whoever writes the core doesn't change the scaffold. When something is missing, they build the rest and say what is
  needed.
- A change that the real thing confirms needs no person's approval beforehand. What can't be confirmed is marked in the
  pull request. How it is merged stays the same.
- What a scaffold has no scenario for, it refuses.
- Everything uses the latest scaffold.
- A stand-in stays free of what belongs to its repo, names included.

**Direction, not decided:** a scaffold has two parts. A stand-in that repos could share one day, and a thin part in each
repo that plugs it into that repo's core. A shared component is slow to change, so first it has to prove itself in one
repo, loom. Until then nothing is shared or prepared for sharing.

**On trial:** agents that ask for what is missing ([loom#787](https://github.com/tunnel49/loom/issues/787)).

**Turned down**
- The code's agent extends the scaffold as it goes: a wrong guess about the real thing then passes every test.
- Trusting the service's published description alone: it caught 2 of the 6 faults we have seen.

**The strongest case against:** a build that needs something new takes another round, and someone has to look after the
scaffold.

**Look again when** the proof of concept in loom has held, or agents write small scaffolds of their own.

**Evidence:** 2026-12-26, refusals tried on the real GitHub, and loom's stand-in compared with tackler's
([loom#786](https://github.com/tunnel49/loom/issues/786)).
