# Telemetry from every system is available in one place, Grafana Cloud

**Decided:** the metrics, logs and traces of all our systems are available, and can be used together, in a single
location, because that is the core of deciding on data. The location is Grafana Cloud.

**For your Change**
- A new system's telemetry is available in Grafana Cloud.
- It doesn't have to be stored there. Grafana can read it where it is, through a data source, such as the one for
  [Google Cloud Monitoring](https://grafana.com/docs/grafana/latest/datasources/google-cloud-monitoring/configure/). Several
  data sources are fine.
- What we send goes to Grafana Cloud's own stores: metrics to Mimir, logs to Loki, traces to Tempo.
- Which system is read and which one sends isn't decided here. For the factory's builds,
  [loom/ADR-0039](https://github.com/tunnel49/loom/blob/main/docs/decisions/0039-runs-are-sent-to-grafana-cloud/adr.md)
  still holds.

**Turned down**
- Looking in each system's own pages: nobody sees the whole, or can follow a piece of work from one system to the next.
- Google Cloud Observability as the single location: most of our work runs outside Google Cloud, on GitHub's machines and in
  Temporal Cloud.
- Hosting Grafana and its stores ourselves: it costs too much for our size.

**The strongest case against:** one place is also one place that can fail, and on the free plan what we send is
[gone after 14 days](https://grafana.com/pricing/).

**Look again when** a system we need can neither send to Grafana Cloud nor be read from it, or the free plan's limits are
near. Keeping data for longer is [weave#51](https://github.com/tunnel49/weave/issues/51).

**Evidence:** 2027-01-01, compared from documentation. loom and Renovate already send to Grafana Cloud. Reading Google Cloud
Monitoring from it, and the alternatives, weren't tried.
