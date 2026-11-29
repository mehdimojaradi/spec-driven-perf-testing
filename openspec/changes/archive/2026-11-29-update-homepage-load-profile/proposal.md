# Proposal

## Why

The homepage load test needs a stronger throughput profile and stricter latency acceptance for load-testing Grafana.com.

## What Changes

- Test type: **load**.
- Ramp virtual users to **25 VUs**.
- Set the observed load p95 latency threshold to **5000ms**.
- Add or update `tests/load/homepage.test.js` as the load entrypoint.

## Capabilities

### New Capabilities
- `load-testing/homepage`: Defines the Grafana.com homepage 25-VU load profile and observed latency acceptance behavior.

### Modified Capabilities
- None.

## Impact

- Affected code: `tests/load/homepage.test.js`.
- External target: `https://grafana.com`.
- k6 test configuration and reporting.
