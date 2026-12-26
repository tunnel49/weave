# The core has no configuration, and tests plug it into a scaffold

**Decided:** the core holds only production code and can't see what it is plugged into, so it does in a test what it does
in production. The scaffold, what stands in for the outside in a test, holds no production code. Adapters are a thin
layer between the two, there only so that the core can be plugged into either.

**For your change**
- The core reads no environment or settings and opens no connection. The program's start hands them in. Which repo or
  issue to work on is an argument.
- A scaffold's values differ, keys above all, but never so that they tell it from production. A test has a key too, just
  another one. A missing value is an error, and never means "this is a test" or "this is production".
- No branch is there only for a test.
- An adapter decides nothing. What an answer means, paging, retries and giving up are the core's.
- The scaffold behaves as the real service does, silence and late answers included. No adapter hides that.
- Scenarios test the core.

**Turned down**
- The rest of ports and adapters, such as our own interface for each service: being able to plug is enough.
- Adapters without code: no help when the core acts on their settings.

**The strongest case against:** more is handed around, and the program's start can still be wrong. Only a real run
shows that.

**Look again when** a service can't be plugged in without a decision in its adapter.

**Evidence:** 2026-12-26, tried on loom ([loom#786](https://github.com/tunnel49/loom/issues/786)). Its code doesn't follow
this yet.
