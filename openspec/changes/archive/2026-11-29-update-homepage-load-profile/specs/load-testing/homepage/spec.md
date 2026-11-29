# load-testing/homepage Specification

## Purpose
Defines the Grafana.com homepage load profile and latency acceptance criteria.

## ADDED Requirements

### Requirement: Homepage load reaches 25 virtual users
The load test SHALL ramp virtual users up to a peak of 25 VUs.

#### Scenario: Peak load is reached
- **GIVEN** the homepage load test is started
- **WHEN** the configured ramp completes
- **THEN** the test SHALL execute at a peak of 25 VUs

### Requirement: Homepage p95 latency stays below 5000ms
The load test SHALL fail when homepage p95 latency reaches 5000ms or higher.

#### Scenario: Latency meets the load threshold
- **GIVEN** the homepage load test is running
- **WHEN** measured p95 latency is under 5000ms
- **THEN** the latency threshold SHALL pass
