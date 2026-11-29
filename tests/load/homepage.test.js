import http from 'k6/http';
import { check } from 'k6';
import { thresholdProfiles } from '../../src/config/thresholds.js';

export const options = {
    stages: [
        { duration: '30s', target: 10 },
        { duration: '30s', target: 25 },
        { duration: '30s', target: 25 },
        { duration: '30s', target: 0 },
    ],
    thresholds: thresholdProfiles.load,
};

export default function () {
    const response = http.get('https://grafana.com');

    check(response, {
        'homepage returns HTTP 200': (res) => res.status === 200,
    });
}
