# No npm or npx, and what we fetch is pinned, a week old and boxed in

**Decided:** nothing of ours runs `npm` or `npx`, for any purpose. We avoid Node and Python. The reason is the
supply chain: one taken-over package must not reach our code or our keys, and npm's and Python's tools tend to bring
large graphs of them. So the same questions go for whatever a build fetches, with any tool.

**For your change**, answer these about each new thing it fetches:
- How large is its graph: how many packages, from how many publishers? One signed program is best.
- Is all of it pinned by hash, down to the last package?
- Can it run something when it is installed? It must not.
- Does a new version wait 7 days? One that fixes a security hole may skip that, named by its version.
- What can it reach when it runs? No secrets, network or writing beyond its task.

Look for a program of its own first, then a Go module. Deno is for scripts on its standard library, not a way to npm
packages. An npm package that we can't replace yet runs under Deno, with a lock file and only the permissions it needs. Where Deno can't, use pnpm in a container, with a frozen lock file, `minimumReleaseAge: 10080`,
`minimumReleaseAgeStrict: true`, `minimumReleaseAgeIgnoreMissingTime: false`, `trustPolicy: no-downgrade` and no
`allowBuilds`.

**Turned down**
- `npm ci` with a lock file and no scripts: pins just as well, but needs Node, and the next `npx` is a word away.
- pnpm first: it checks more at install, but needs Node, which can reach all that the job can.

**The strongest case against:** Deno and pnpm fetch the same packages from the same registry. A bad version that
nobody notices for 7 days gets through. Only a smaller graph helps against that. OpenSpec brings 65 packages, so doing
its two commands that we use in Go is the later step, and a decision of its own.

**Look again when** a tool we need runs under neither, or OpenSpec is replaced
([0013](../0013-provisional-keep-openspec/adr.md)).

**Evidence:** 2026-12-26. OpenSpec 2.3.0 gave the same results under Deno 2.9.9 as under Node on three repos, and
archived two changes alike. Deno refused a wrong hash and versions two days old. pnpm's settings are from
[its documentation](https://pnpm.io/supply-chain-security), not tried.
