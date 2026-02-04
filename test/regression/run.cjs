const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const loadTypeScript = require('./load-typescript.cjs');
const api = loadTypeScript(path.resolve(__dirname, '../../services/savedMovieData.ts'), path.resolve(__dirname, '../../.'));
const directory = path.join(__dirname, 'cases');
const seen = new Set();
const files = readdirSync(directory).filter((f) => f.endsWith('.jsonl')).sort();
assert.ok(files.length, 'No regression fixtures found');
for (const file of files) {
  const lines = readFileSync(path.join(directory, file), 'utf8').trim().split('\n');
  for (const line of lines) {
    const c = JSON.parse(line);
    assert.ok(typeof c.name === 'string' && c.name.length > 0);
    assert.ok(!seen.has(c.name), `Duplicate case: ${c.name}`);
    seen.add(c.name);
    test(c.name, () => {
      const before = structuredClone(c);
      assert.deepEqual(api.decodeSavedMovies(c.raw), c.expected);
      assert.deepEqual(c, before, 'The production function mutated its input');
    });
  }
}
