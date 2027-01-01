# Telemetry from every system is in one place, Grafana Cloud

**Decided:** the metrics, logs and traces of all our systems are available in a single location, because that is the core
of deciding on data. The location is Grafana Cloud: metrics in Mimir, logs in Loki, traces in Tempo.

**For your Change**
- A system's telemetry has to reach Grafana Cloud, also when the system has a place of its own for it, as Google Cloud and
  Temporal do.
- Don't add a second place where people or agents look for telemetry.
- How it gets there isn't decided here. For the factory's builds,
  [loom/ADR-0039](https://github.com/tunnel49/loom/blob/main/docs/decisions/0039-runs-are-sent-to-grafana-cloud/adr.md)
  still holds.

**Turned down**
- Leaving telemetry in each system, with Grafana reading it there: nothing is moved or stored twice, but each system has
  its own form, limits and retention, so following one piece of work through several of them is hard.
- Google Cloud Observability: most of our work runs outside Google Cloud, on GitHub's machines and in Temporal Cloud.
- Hosting Mimir, Loki and Tempo ourselves: it costs too much for our size.

**The strongest case against:** the free plan [forgets after 14 days](https://grafana.com/pricing/), while Google
[keeps logs for 30](https://cloud.google.com/products/observability/pricing). One place is also one place that can fail.

**Look again when** decisions need data older than 14 days and neither a paid plan nor
[weave#51](https://github.com/tunnel49/weave/issues/51) solves it, or the free plan's limits are near.

**Evidence:** 2027-01-01, compared from documentation. loom and Renovate already send to Grafana Cloud; the alternatives weren't
tried.
