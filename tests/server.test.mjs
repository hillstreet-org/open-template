import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppServer } from '../server.mjs';

async function withServer(t) {
  const server = createAppServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  }));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  return 'http://127.0.0.1:' + address.port;
}

test('GET /health returns an HTTP 200 JSON health response', async t => {
  const baseUrl = await withServer(t);
  const response = await fetch(baseUrl + '/health');
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'application/json; charset=utf-8');
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('GET / returns the default service response', async t => {
  const baseUrl = await withServer(t);
  const response = await fetch(baseUrl + '/');
  assert.equal(response.status, 200);
  assert.match(await response.text(), /service is running/i);
});

test('unknown routes return a JSON 404 response', async t => {
  const baseUrl = await withServer(t);
  const response = await fetch(baseUrl + '/missing');
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'not_found' });
});
