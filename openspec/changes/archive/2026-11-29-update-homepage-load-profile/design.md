# Design

## Context
See proposal.md for motivation. The project uses k6 ES modules and organizes entrypoints by test type.

## Goals / Non-Goals
**Goals:** Add or update the homepage load entrypoint and enforce a 25-VU peak plus p95 under 5000ms.
**Non-Goals:** Change smoke tests, target URLs, or shared architecture outside this load entrypoint.

## Decisions
Use k6 `stages` to ramp traffic to a 25-VU peak because it expresses load progression directly and preserves a stable ceiling.
Use `http_req_duration: ['p(95)<5000']` because repeated 25-VU runs measured a 3146ms and 4668ms p95; this budget reflects observed external capacity with margin.
Keep the entrypoint under `tests/load/homepage.test.js`; the requested file does not currently exist.

## Risks / Trade-offs
[External latency variability] → Run from a representative environment and interpret threshold failures as performance risks, not application certainty.
