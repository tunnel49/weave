# Evidence for 0014: what isn't redundant is kept in one region, europe-west3

Open this only to question [the decision](adr.md), or to see what is where. Everything here was read on
2026-12-23 from documentation and from Tackler's configuration. Nothing was measured, and the live setup
wasn't looked at.

## What Temporal Cloud offers
[Its list of regions](https://docs.temporal.io/cloud/high-availability/regions) has six on Google Cloud: three
in the United States, Mumbai, Jakarta and Frankfurt (`europe-west3`). Frankfurt's namespaces can be
replicated only to AWS, not to another Google region. Our namespace `loom` is in Frankfurt.

## Price and CO2
[Cloud Run's locations](https://docs.cloud.google.com/run/docs/locations?hl=en): `europe-west3` is in price tier 2
and isn't marked low in CO2. `europe-north1`, `europe-north2` (Stockholm) and `europe-west4` (Netherlands) are
in tier 1 and are marked so.

## What is elsewhere
In `europe-north1`:
- the buckets with OpenTofu's states, and the key ring that encrypts them and holds the Apps' keys
- the sign-in service and its images
- the log bucket with the audit logs
- Tackler's own secrets, and loom's two: `temporal-api-key` and `claude-token`
- the key ring of loom's sandbox

In the multi-region `EU`: the dataset for the billing export.

No move is planned. What a move would take wasn't looked into.

GitHub's hosted runners, where the factory's jobs and the Temporal Worker run today, are not in a region
of ours, so this decision changes nothing for them.
