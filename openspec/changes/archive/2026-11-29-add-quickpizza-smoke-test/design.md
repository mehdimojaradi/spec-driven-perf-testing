# Design

## Context

The project follows a modular k6 architecture with separate test types (smoke, load, stress, spike, soak). The QuickPizza homepage smoke test will be added as a new test entrypoint at `tests/smoke/quickpizza-homepage.test.js`. Existing infrastructure includes:
- `src/config/env.js` for base URLs and environment config
- `src/config/thresholds.js` for per-test-type k6 threshold profiles
- `src/services/<domain>.js` for reusable API request builders
- `src/checks/<domain>.js` for reusable k6 check helpers

## Goals / Non-Goals

**Goals:**
- Create a smoke test for QuickPizza homepage at `tests/smoke/quickpizza-homepage.test.js`
- Configure test with 1 VU for 10 seconds duration
- Verify HTTP 200 status and p95 latency < 500ms
- Follow existing modular k6 architecture patterns

**Non-Goals:**
- Load, stress, spike, or soak testing for QuickPizza
- Testing other QuickPizza endpoints
- Modifying existing test infrastructure

## Decisions

1. **Test file location**: `tests/smoke/quickpizza-homepage.test.js` - follows the established pattern for smoke test entrypoints
2. **Test configuration**: Use k6 options directly in the test file (1 VU, 10s duration) rather than thresholds.js since this is a simple smoke test
3. **HTTP request**: Direct `http.get()` call to https://quickpizza.grafana.com - no need for a service builder for a single endpoint
4. **Checks**: Use inline k6 checks for HTTP 200 and p95 latency - no need for a separate checks module for this simple test
5. **Thresholds**: Define thresholds inline in the test file for p95 latency < 500ms

## Risks / Trade-offs

- [Risk] External dependency on quickpizza.grafana.com availability → Mitigation: Test is a smoke test; failures indicate environment issues, not code issues
- [Risk] Network latency variance may cause flaky p95 threshold → Mitigation: 500ms threshold is generous for a homepage; can be adjusted if needed
- [Trade-off] Inline configuration vs. shared config → Chosen inline for simplicity since this is a single-purpose smoke test

## Migration Plan

1. Create `tests/smoke/quickpizza-homepage.test.js` with the smoke test implementation
2. Run the test locally to verify it passes: `k6 run tests/smoke/quickpizza-homepage.test.js`
3. Add to CI pipeline if needed (out of scope for this change)

## Open Questions

None