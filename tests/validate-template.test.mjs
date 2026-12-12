import test from 'node:test';
import assert from 'node:assert/strict';
import { validateProjectConfig } from '../scripts/validate-template.mjs';

const valid = {
  schemaVersion: 1,
  project: { name: 'example-service', description: 'Example service' },
  branches: { development: 'develop', staging: 'staging', production: 'main' },
  runtime: { type: 'node', nodeVersion: '22' },
  deployment: { provider: 'cloudflare-workers', stagingEnvironment: 'staging', productionEnvironment: 'production' },
  containers: { enabled: true, image: 'example/service' },
  integrations: { linear: true, sentry: true, notion: true, gitbook: true, aiAgenTeam: true }
};

test('accepts a complete and internally consistent project configuration', () => {
  assert.deepEqual(validateProjectConfig(valid), []);
});

test('rejects a project without a project name', () => {
  const config = structuredClone(valid);
  config.project.name = '';
  assert.ok(validateProjectConfig(config).some(message => message.includes('project.name')));
});

test('rejects a production branch that is not main', () => {
  const config = structuredClone(valid);
  config.branches.production = 'release';
  assert.ok(validateProjectConfig(config).some(message => message.includes('branches.production')));
});

test('rejects identical staging and production branches', () => {
  const config = structuredClone(valid);
  config.branches.staging = 'main';
  assert.ok(validateProjectConfig(config).some(message => message.includes('branches.staging')));
});

test('rejects unsupported runtime types', () => {
  const config = structuredClone(valid);
  config.runtime.type = 'unknown-runtime';
  assert.ok(validateProjectConfig(config).some(message => message.includes('runtime.type')));
});

test('reports missing required integration flags without throwing', () => {
  const config = structuredClone(valid);
  delete config.integrations;
  assert.ok(validateProjectConfig(config).some(message => message.includes('integrations')));
});
