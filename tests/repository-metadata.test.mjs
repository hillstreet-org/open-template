import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Release Please configuration and manifest are valid JSON', () => {
  assert.equal(JSON.parse(read('release-please-config.json'))['release-type'], 'node');
  assert.equal(JSON.parse(read('.release-please-manifest.json'))['.'], '0.1.0');
});

test('Node version file contains one valid major version', () => {
  assert.equal(read('.nvmrc'), '22\n');
});

test('npm configuration contains one setting per line', () => {
  assert.deepEqual(read('.npmrc').trimEnd().split(/\r?\n/), [
    'audit=true',
    'fund=false',
    'save-exact=true',
    'engine-strict=true'
  ]);
});

test('initial D1 migration is valid readable SQL text', () => {
  const sql = read('migrations/0001_initial.sql');
  assert.match(sql, /CREATE TABLE IF NOT EXISTS app_settings \(/);
  assert.match(sql, /key TEXT PRIMARY KEY,/);
  assert.match(sql, /value_json TEXT NOT NULL,/);
  assert.match(sql, /updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP/);
  assert.match(sql, /\);\n$/);
  assert.equal(sql.includes('\\n'), false);
});
