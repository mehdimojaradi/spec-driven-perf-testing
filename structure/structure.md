## Project Structure

```text
├── openspec/
│   ├── config.yaml
│   └── specs/
│       ├── smoke-testing/spec.md    # Gherkin specs for smoke tests
│       ├── load-testing/spec.md     # Gherkin specs for load tests
│       └── stress-testing/spec.md   # Gherkin specs for stress tests
├── src/
│   ├── config/
│   │   ├── env.js                   # Base URLs & shared settings
│   │   └── thresholds.js            # Thresholds per test type
│   ├── services/
│   │   └── pizza.js                 # Reusable API requests
│   └── checks/
│       └── common.js                # Reusable status/payload checks
└── tests/
    ├── smoke/
    │   └── homepage.test.js         # Smoke test entrypoint
    ├── load/
    │   └── homepage.test.js         # Load test entrypoint
    └── stress/
        └── homepage.test.js         # Stress test entrypoint
```
