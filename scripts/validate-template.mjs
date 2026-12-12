import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const runtimes = new Set(['node', 'cloudflare-worker', 'cloudflare-pages', 'python', 'go', 'rust', 'static', 'container']);
const deploymentProviders = new Set(['none', 'cloudflare-workers', 'cloudflare-pages', 'docker', 'external']);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateProjectConfig(config) {
  const errors = [];
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  if (!isObject(config)) return ['root must be a JSON object'];
  if (config.schemaVersion !== 1) errors.push('schemaVersion must equal 1');

  if (!isObject(config.project)) errors.push('project must be an object');
  else {
    if (typeof config.project.name !== 'string' || !slugPattern.test(config.project.name)) {
      errors.push('project.name must be a lowercase kebab-case slug');
    }
    if (typeof config.project.description !== 'string' || config.project.description.trim().length < 8) {
      errors.push('project.description must contain at least 8 non-whitespace characters');
    }
  }

  if (!isObject(config.branches)) errors.push('branches must be an object');
  else {
    for (const key of ['development', 'staging', 'production']) {
      if (typeof config.branches[key] !== 'string' || !/^[A-Za-z0-9._/-]+$/.test(config.branches[key])) {
        errors.push('branches.' + key + ' must be a valid non-empty branch name');
      }
    }
    if (config.branches.production !== 'main') errors.push('branches.production must be main');
    if (new Set([config.branches.development, config.branches.staging, config.branches.production]).size !== 3) {
      errors.push('branches.development, branches.staging, and branches.production must be distinct');
    }
  }

  if (!isObject(config.runtime)) errors.push('runtime must be an object');
  else {
    if (!runtimes.has(config.runtime.type)) errors.push('runtime.type is unsupported');
    if (config.runtime.type === 'node' && !/^\d+$/.test(String(config.runtime.nodeVersion ?? ''))) {
      errors.push('runtime.nodeVersion must be a numeric major version for Node.js projects');
    }
  }

  if (!isObject(config.deployment)) errors.push('deployment must be an object');
  else {
    if (typeof config.deployment.enabled !== 'boolean') errors.push('deployment.enabled must be boolean');
    if (!deploymentProviders.has(config.deployment.provider)) errors.push('deployment.provider is unsupported');
    if (config.deployment.stagingEnvironment !== 'staging') errors.push('deployment.stagingEnvironment must be staging');
    if (config.deployment.productionEnvironment !== 'production') errors.push('deployment.productionEnvironment must be production');
    if (typeof config.deployment.healthcheckPath !== 'string' || !/^\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*$/.test(config.deployment.healthcheckPath)) {
      errors.push('deployment.healthcheckPath must be a valid absolute URL path beginning with /');
    }
    if (config.deployment.enabled && config.deployment.provider === 'none') {
      errors.push('deployment.provider cannot be none when deployment.enabled is true');
    }
  }

  if (!isObject(config.containers)) errors.push('containers must be an object');
  else {
    if (typeof config.containers.enabled !== 'boolean') errors.push('containers.enabled must be boolean');
    if (typeof config.containers.port !== 'number' || !Number.isInteger(config.containers.port) || config.containers.port < 1 || config.containers.port > 65535) {
      errors.push('containers.port must be an integer from 1 through 65535');
    }
    if (typeof config.containers.image !== 'string' || !/^[a-z0-9._-]+\/[a-z0-9._/-]+$/.test(config.containers.image)) {
      errors.push('containers.image must be a namespace/repository image name');
    }
  }

  if (!isObject(config.integrations)) errors.push('integrations must be an object');
  else {
    for (const key of ['linear', 'sentry', 'notion', 'gitbook', 'aiAgenTeam']) {
      if (typeof config.integrations[key] !== 'boolean') errors.push('integrations.' + key + ' must be boolean');
    }
  }

  if (!isObject(config.automation)) errors.push('automation must be an object');
  else {
    if (!Number.isInteger(config.automation.maxRepairAttempts) || config.automation.maxRepairAttempts < 1 || config.automation.maxRepairAttempts > 3) {
      errors.push('automation.maxRepairAttempts must be an integer from 1 through 3');
    }
    if (typeof config.automation.requireAiApproval !== 'boolean') errors.push('automation.requireAiApproval must be boolean');
    if (!['ai-app-check-and-labels', 'disabled'].includes(config.automation.autoMerge)) {
      errors.push('automation.autoMerge must be ai-app-check-and-labels or disabled');
    }
    if (config.automation.promotion !== 'develop-to-staging-to-main') {
      errors.push('automation.promotion must be develop-to-staging-to-main');
    }
  }
  return errors;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const configPath = resolve(process.cwd(), process.argv[2] ?? 'project.config.json');
  try {
    const config = JSON.parse(readFileSync(configPath, 'utf8'));
    const errors = validateProjectConfig(config);
    if (errors.length) {
      console.error('Project configuration is invalid:');
      for (const error of errors) console.error('- ' + error);
      process.exitCode = 1;
    } else {
      console.log('Project configuration valid: ' + config.project.name);
    }
  } catch (error) {
    console.error('Unable to read or parse ' + configPath + ': ' + error.message);
    process.exitCode = 1;
  }
}
