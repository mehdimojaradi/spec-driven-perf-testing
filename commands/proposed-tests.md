**1.**```/openspec-propose```
 Add a smoke test for the QuickPizza homepage with 1 VU for 10s, verifying HTTP 200 status and p95 latency under 500ms. \
**2.** to update a task: \
- if archived: \
    ```/openspec-propose``` Update the load test in tests/load/homepage.test.js to ramp up to 25 VUs instead of 10 VUs and tighten p95 latency threshold to 600ms.
- if not archived yet: \
    Add a new - [ ] line wherever you want it executed (for example, - [ ] 1.4 Add custom X-Request-ID header in src/services/pizza.js).
