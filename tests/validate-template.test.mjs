import test from 'node:test';
import assert from 'node:assert/strict';
import { validateProjectConfig } from '../scripts/validate-template.mjs';

const valid = {
  schemaVersion: 1,
  project: { name: 'example-service', description: 'Example service' },
  branches: { development: 'develop', staging: 'staging', production: 'main' },
  runtime: { type: 'node', nodeVersion: '22' },
  deployment: { enabled: true, provider: 'cloudflare-workers', stagingEnvironment: 'staging', productionEnvironment: 'production', healthcheckPath: '/health' },
  containers: { enabled: true, image: 'example/service', port: 3000 },
  integrations: { linear: false, sentry: false, notion: false, gitbook: false, aiAgenTeam: true },
  automation: { maxRepairAttempts: 3, requireAiApproval: true, autoMerge: 'ai-app-check-and-labels', promotion: 'develop-to-staging-to-main' }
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

test('rejects deployment enabled without a deployment provider', () => {
  const config = structuredClone(valid);
  config.deployment.provider = 'none';
  assert.ok(validateProjectConfig(config).some(message => message.includes('deployment.provider')));
});

test('rejects an invalid container image reference', () => {
  const config = structuredClone(valid);
  config.containers.image = 'latest';
  assert.ok(validateProjectConfig(config).some(message => message.includes('containers.image')));
});

test('rejects an invalid container port', () => {
  const config = structuredClone(valid);
  config.containers.port = 70000;
  assert.ok(validateProjectConfig(config).some(message => message.includes('containers.port')));
});

test('rejects an excessive autonomous repair limit', () => {
  const config = structuredClone(valid);
  config.automation.maxRepairAttempts = 4;
  assert.ok(validateProjectConfig(config).some(message => message.includes('automation.maxRepairAttempts')));
});

test('rejects auto-merge without the AI app approval contract', () => {
  const config = structuredClone(valid);
  config.automation.autoMerge = 'labels-only';
  assert.ok(validateProjectConfig(config).some(message => message.includes('automation.autoMerge')));
});

test('rejects an invalid health-check path', () => {
  const config = structuredClone(valid);
  config.deployment.healthcheckPath = 'health';
  assert.ok(validateProjectConfig(config).some(message => message.includes('deployment.healthcheckPath')));
});
