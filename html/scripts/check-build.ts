import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
assert.deepEqual(await readdir(dist), ['index.html'], 'Build must emit only index.html');

const html = await readFile(new URL('index.html', dist), 'utf8');
const envelope = html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (script, attributes) => {
  assert.doesNotMatch(attributes, /\bsrc\s*=/i, 'Scripts must be inline');
  return '';
});
assert.notEqual(envelope, html, 'Build must contain inline JavaScript');
assert.match(envelope, /<style\b[^>]*>/i, 'Build must contain inline CSS');
assert.doesNotMatch(envelope, /<link\b[^>]*\bhref\s*=/i, 'Build must not reference external assets');
