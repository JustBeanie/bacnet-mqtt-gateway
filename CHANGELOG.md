# Changelog

## 2.0.5

- Fix security advisories in `cron-parser`, `semver`, `cross-spawn`, `tar`,
  `glob`, `minimatch`, and `ws`.
- Run `node-schedule` on `cron-parser` 5 through a local patch, with tests that
  use the real library. Polling schedules that contain only spaces are now
  rejected.
- Update axios, mqtt, vue, and other dependencies.

## 2.0.4

- Rate-limit requests for bundled console assets with a separate budget for
  each client. This resolves CodeQL alerts #1 and #2.

## 2.0.3

- Make configuration saves atomic and discard poll results from superseded
  configurations.
- Bound BACnet requests and MQTT publishes, and fix segmented replies, indexed
  discovery, and writes without an explicit priority.
- Drain active work during shutdown and retain up to seven days and 100,000 rows
  of poll history.
- Fix races in credential refresh, password changes, and console requests.
- Update `ip-address` to 10.7.5 and run Supervisor and MQTT smoke tests in CI.

## 2.0.2

- Replace the app manifest's obsolete `watchdog:` key with a Docker
  `HEALTHCHECK` probing `/health` over loopback, which the server already
  exempts from its ingress source restriction. The Home Assistant app linter
  rejects `watchdog:`, and this repository owns the Dockerfile it moves into.

## 2.0.1

- Take ownership of the application source, tests, and container build from
  `JustBeanie/ha-addons`, which previously carried a byte-identical copy of this
  tree.
- Add CI on `master` running the Jest suite with its coverage gate on Node 22
  and 24, plus a dependency audit.
- Add a tag-triggered release workflow publishing
  `ghcr.io/justbeanie/bacnet-mqtt-gateway-amd64` and `-aarch64`, built on native
  runners rather than QEMU emulation.
- Move the Home Assistant app manifest, options schema, translations, AppArmor
  profile, and user documentation to `JustBeanie/ha-addons`, which now installs
  the published image instead of building one on the Home Assistant host.
- Point `org.opencontainers.image.source` and `package.json` `repository` at
  this repository so the published packages link back to the build that
  produced them.

## 2.0.0

- Add native Home Assistant OS/Supervisor app packaging for `amd64` and
  `aarch64`.
- Add administrator-only Home Assistant ingress on port `18082`.
- Add Supervisor MQTT service discovery and external MQTT/TLS configuration.
- Add writable `app_config` storage and persistent app data using the current
  Supervisor 2026.07 naming.
- Add protected operation with a custom AppArmor profile and no privileged
  capabilities.
- Rebase the application source on maintained upstream commit
  `6e4aed4cd326e6feb938e316a37109f6e108b34e` while preserving the requested
  JustBeanie fork's authenticated MQTT and shutdown behavior.
- Upgrade the runtime to current Node.js-compatible dependencies, regenerate a
  deterministic lockfile, and clear the production and development dependency
  audit.
- Publish retained Home Assistant MQTT Discovery configuration, unique
  per-device entities, availability, BACnet units, and QoS 1 state.
- Make the operations console ingress-prefix-aware, remove CDN dependencies,
  trust the authenticated Home Assistant ingress identity, and restrict the
  listener to the Supervisor ingress proxy.
- Add in-console selection and persistence of BACnet objects for polling.
- Add SIGTERM/SIGINT cleanup for HTTP, MQTT, BACnet schedules, and SQLite.
- Prevent overlapping polls for the same device, await initial configuration
  loading, bound discovery reads, and fall back when devices reject BACnet
  unit-property reads.
- Coalesce offline MQTT publications with a bounded queue, expire stale Home
  Assistant entities, correct BACnet entity type mapping, and throttle broker
  outage retries and logs.
- Add Home Assistant app linting, Node 22/24 tests, and `amd64`/`aarch64`
  container builds in CI.
- Move local builds to the explicit multi-platform Home Assistant base image
  `ghcr.io/home-assistant/base:3.22`; no legacy `build.yaml` is used.
