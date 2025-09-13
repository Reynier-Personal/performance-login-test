import http from 'k6/http';
import { check } from 'k6';
import { SharedArray } from 'k6/data';

// Cargamos el CSV (ruta relativa al directorio donde ejecutas k6)
const users = new SharedArray('users', function () {
  return open('../data/users.csv')
    .split(/\r?\n/)
    .filter(line => line.trim() && !line.toLowerCase().startsWith('username'))
    .map(line => {
      const parts = line.split(',');
      return { username: parts[0].trim(), password: parts[1].trim() };
    });
});

export const options = {
  scenarios: {
    constant_load: {
      executor: 'constant-arrival-rate',
      rate: 20,           // 20 TPS
      timeUnit: '1s',
      duration: '1m',     // duración de prueba (ajustable)
      preAllocatedVUs: 50,
      maxVUs: 200,
    },
  },
  thresholds: {
    // 95% de las peticiones bajo 1500 ms
    http_req_duration: ['p(95)<1500'],
    // tasa de errores < 3%
    http_req_failed: ['rate<0.03'],
  },
};

export default function () {
  const user = users[Math.floor(Math.random() * users.length)];
  const url = 'https://fakestoreapi.com/auth/login';

  const payload = JSON.stringify({
    username: user.username,
    password: user.password,
  });

  const params = { headers: { 'Content-Type': 'application/json' }, timeout: '60s' };

  const res = http.post(url, payload, params);

  check(res, {
    'status 200': (r) => r.status === 200,
    'tiene token': (r) => r.status === 200 && r.json('token') !== undefined && r.json('token') !== '',
  });
}
