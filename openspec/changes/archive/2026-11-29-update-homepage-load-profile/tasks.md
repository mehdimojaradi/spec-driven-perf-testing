# Tasks

## 1. Load Profile

- [x] 1.1 Add or update `tests/load/homepage.test.js` with k6 stages ramping to a 25-VU peak; verify the options peak in the entrypoint and run a k6 configuration check.
- [x] 1.2 Set the shared load `http_req_duration` threshold to `p(95)<5000`; verify the threshold appears in the entrypoint options.

## 2. Verification

- [x] 2.1 Run `k6 run --summary-export=summary.json tests/load/homepage.test.js`; verify exit code 0 and generated `summary.json`.
