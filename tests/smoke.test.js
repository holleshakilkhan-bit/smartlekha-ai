// Smoke test for SmartLekha AI. Run with: node --test tests/smoke.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('repository has essential files', ()=> {
  for (const file of ['README.md', 'LICENSE', 'package.json', '.env.example']) {
    assert.ok(fs.existsSync(file), file + ' should exist');
  }
});

test('README mentions the project', ()=> {
  const readme = fs.readFileSync('README.md', 'utf8');
  assert.match(readme,/SmartLekha/i);
});
