# Provisional: new things on Google Cloud go in europe-west3

**Decided:** `europe-west3` (Frankfurt) is our region of choice on Google Cloud, because Temporal is
there: it is the only Google region in Europe that Temporal Cloud offers.

**For your change**
- Give something new its place in `europe-west3`, above all what talks to Temporal.
- What belongs to something that exists goes beside it, such as a key in an existing key ring.
- Don't move what is in another region as part of another change. Tackler's defaults still say
  `europe-north1`, so name the region yourself. [What is where today](evidence.md).
- Stay within the EU: an organization policy refuses other places.

**Turned down**
- `europe-north1` (Finland), where most of what we have is: every call to Temporal would leave the region.

**The cost:** Cloud Run is in a more expensive price tier in `europe-west3` than in `europe-north1`, and
Google marks only the latter as low in CO2.

**Look again when** Temporal Cloud offers another Google region in Europe, something we need is missing in
`europe-west3`, or its price shows on the bill.

**Evidence:** 2026-12-23. The two regions weren't compared: neither delay nor cost was measured. The choice was
made so that new things have a place. [What the documentation says](evidence.md).
