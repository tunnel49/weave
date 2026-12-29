# A person reads every new sentence in a specification language

**Decided:** in every repo that uses [dialekt](https://github.com/tunnel49/dialekt), a new sentence, or a new meaning
for one, gets a Task of its own, of the kind Language. That Task blocks the one that needs the sentence. The factory
never merges its pull request without a person's approval.

**Why:** specifications are checked against the language, but nothing checks the language. If a sentence means the
wrong thing, every specification that uses it can pass and be wrong.

**For your Change**
- First look for a sentence that already says it. Most Changes should need no new one.
- The Language Task's pull request holds the sentence, its meaning and the function behind it.
- The person asks: is this how we talk about the domain, is the meaning exact, do we already have a sentence for it, and
  does the function do what the meaning says?

**Turned down**
- The build defines new sentences, as [0030](../0030-our-own-spec-format/adr.md) said: they drown among the other code.
- Two pull requests on one Task: needs new rules for their order, and for when the Task is done.

**The strongest case against:** a Story gets more Tasks, and work waits for a person, while
[0018](../0018-reading-code-is-temporary/adr.md) wants people to read less.

**Look again when** people find nothing in new sentences, or Stories often wait for them.

**Evidence:** 2026-12-29, not tried. The kind Language is added when the first repo that the factory builds uses dialekt.
Still open: how the function is finished before the code it asks exists. Until then it should fail with "not built yet".
