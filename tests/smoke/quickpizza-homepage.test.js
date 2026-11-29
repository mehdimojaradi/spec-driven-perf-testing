import http from 'k6/http';
import { check } from 'k6';

export const options = {
    vus: 1,
    duration: '10s',
    thresholds: {
        http_req_duration: ['p(95)<500'],
    },
};

export default function () {
    const response = http.get('https://quickpizza.grafana.com');

    check(response, {
        'homepage returns HTTP 200': (res) => res.status === 200,
    });
}
