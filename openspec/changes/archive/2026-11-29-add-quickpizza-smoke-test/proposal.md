# Proposal

## Why

Add a k6 smoke test for the QuickPizza homepage to verify basic availability and performance (HTTP 200, p95 latency < 500ms) before deploying changes.

## What Changes

- Create a new smoke test at `tests/smoke/quickpizza-homepage.test.js`
- Target URL: https://quickpizza.grafana.com
- Test configuration: 1 VU for 10 seconds
- Verify HTTP 200 status and p95 latency under 500ms

## Capabilities

### New Capabilities

- `smoke-testing/quickpizza-homepage`: Smoke test for QuickPizza homepage availability and latency

### Modified Capabilities

None

## Impact

- New test file: `tests/smoke/quickpizza-homepage.test.js`
- Uses existing k6 infrastructure (env config, thresholds, checks)
- No breaking changes