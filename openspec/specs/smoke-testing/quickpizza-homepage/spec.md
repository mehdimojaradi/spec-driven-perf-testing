# smoke-testing/quickpizza-homepage Specification

## Purpose

Provides a smoke test for the QuickPizza homepage to verify basic availability and performance before deploying changes.

## Requirements

### Requirement: QuickPizza homepage returns HTTP 200
The system SHALL return HTTP 200 status when accessing the QuickPizza homepage.

#### Scenario: Homepage accessible
- **WHEN** a GET request is made to https://quickpizza.grafana.com
- **THEN** the response status SHALL be 200

### Requirement: QuickPizza homepage meets latency threshold
The system SHALL respond with p95 latency under 500ms for the QuickPizza homepage.

#### Scenario: Latency within threshold
- **WHEN** a GET request is made to https://quickpizza.grafana.com
- **THEN** the p95 response time SHALL be less than 500ms
