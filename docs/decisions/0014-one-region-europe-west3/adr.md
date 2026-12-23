# What isn't redundant is kept in one region, europe-west3

**Decided:** when something can't be made redundant, what works together is kept in one place. On Google
Cloud that is the region `europe-west3` (Frankfurt), because Temporal's namespace is there. It is the only
Google region in Europe that Temporal Cloud offers.

**For your change**
- Give something new its place in `europe-west3`.
- If it has to pick a zone, such as a virtual machine or a disk, use the same zone as what it works with.
  Spreading single parts over zones makes nothing redundant: each zone is one more that can stop the whole.
- What belongs to something that exists goes beside it, such as a key in an existing key ring.
- Tackler's defaults still say `europe-north1`, so name the region yourself.
- Don't move what is elsewhere as part of another change. [What is where today](evidence.md).

**Turned down**
- `europe-north1` (Finland), where most of what we have is: Temporal isn't there, so work would depend on
  two regions.

**The cost:** Cloud Run is in a more expensive price tier in `europe-west3`, and Google doesn't mark the
region as low in CO2, as it does `europe-north1`.

**Look again when** Temporal Cloud offers another Google region in Europe, something we need is missing in
`europe-west3`, or something has to be redundant.

**Evidence:** 2026-12-23, [from documentation and Tackler's configuration](evidence.md). Delay and cost weren't
measured.
