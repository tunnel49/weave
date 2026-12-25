# Every change leads back to the idea it came from

**Decided:** each step from idea to code links to the step it came from. Anyone can start at a change in the repo and
follow the links up to its idea. The repo holds the link, and the history stays on the issues.

**What must hold**
1. A pull request with code closes its Task.
2. An OpenSpec change links its Task in its `proposal.md`, which stays with it when it is archived.
3. A Task is a sub-issue of the Story, Bug or Proposal it serves. Routine maintenance is the exception.
4. A Story, Bug or Proposal links the idea or signal it came from. If there is none, such as after a conversation, its
   own text says what need it came from.

It holds for what is made after this record. Whatever makes an issue or a change, a person or the factory, also makes
its link.

**Turned down**
- Copying the history into the repo: the copy goes stale, and the factory's agents would read it as instructions.
- Links only from the idea down to its Stories: someone who starts at the code can't follow them.
- A graph of all relations ([weave#27](https://github.com/tunnel49/weave/issues/27)): these links are enough for this
  question, and could feed one later.

**The strongest case against:** the repo alone then doesn't say why. The trail is lost with GitHub or a deleted issue,
and an issue can be edited after the code was built. So a change still gives its whole reason in its own Why.

**Look again when** we leave GitHub, or when someone follows the links and still can't tell why a change was made.

**Evidence:** 2026-12-25, one change followed and all links counted
([weave#46](https://github.com/tunnel49/weave/issues/46)). In loom, whose rules ask for it, all 88 changes link an issue.
Only 8 of 243 Stories, Bugs and Proposals name an idea or a signal.
