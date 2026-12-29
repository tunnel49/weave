# Settings that several repositories use

This branch holds only settings, no code, and shares no history with `main`. Workflows here and in other
repositories read `settings.env` from it. It has `main`'s protection: every change goes through an approved pull request.
It is public, so it holds no secrets.

A setting that only one repository uses is in that repository's own branch `environment`, such as
[loom's](https://github.com/tunnel49/loom/tree/environment).

A change here starts no run. The next one uses it. Why:
[decision 0011](https://github.com/tunnel49/weave/blob/main/docs/decisions/README.md).

| Setting | What it is | Used by |
|---|---|---|
| `AUDIT_CLIENT_ID` | client ID of the App `tunnel49-temple-audit` | loom's `audit.yaml`, which runs in temple |
| `GOOGLE_PROJECT` | ID of the Google project that holds the secrets | weave's `renovate.yaml`, loom's workflows (from loom's file for now) |
| `GRAFANA_OTLP_URL` | address our Grafana takes logs, traces and metrics at | weave's `renovate.yaml`, loom's workflows (from loom's file for now) |
| `GRAFANA_OTLP_USER` | user to send there with: our stack's ID | weave's `renovate.yaml`, loom's workflows (from loom's file for now) |
| `RENOVATE_CLIENT_ID` | client ID of the App `tunnel49-weave-renovate` | weave's `renovate.yaml` |
| `RENOVATE_GRAFANA_KEY_SECRET` | name in Secret Manager of the key that sends Renovate's log to Grafana | weave's `renovate.yaml` |
| `RENOVATE_LOG_WIF_PROVIDER` | the sign-in to Google that lets only that job in | weave's `renovate.yaml` |
