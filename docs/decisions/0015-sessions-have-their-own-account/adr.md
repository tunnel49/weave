# Claude sessions have a GitHub account of their own

**Decided:** a Claude session works on GitHub as a machine user, a member of the organization with Write. What
only a person should do, such as approving or starting an Apply, is done from a person's own account, and no
agent, tool or stored token has access to that.

**For your change**
- Don't give the machine user Admin, Maintain, an organization role or a place on a ruleset's bypass list.
- Don't build a rule on who wrote a pull request. Every pull request needs its approval in the same way.
- A workflow or a factory agent acts as a GitHub App, not as the machine user.

**Turned down**
- Sessions that act as a person: nobody can approve their own pull request on GitHub, and an approval would
  no longer show that a person gave it.
- A GitHub App or a stored token for sessions: the session's proxy replaces any token it sends, and every
  command in the session could read it.
- An outside collaborator: takes a paid seat all the same.

**Look again when** access with a time limit is taken up
([loom#107](https://github.com/tunnel49/loom/issues/107)). What the account may do by default is still open
there.

**Evidence:** 2026-12-09 to 2026-12-11. The proxy was tried, and the options are compared in
[loom#107](https://github.com/tunnel49/loom/issues/107).
