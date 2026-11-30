import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
assert.deepEqual(await readdir(dist), ['index.html'], 'Build must emit only index.html');

const html = await readFile(new URL('index.html', dist), 'utf8');
const envelope = html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (script, attributes) => {
  assert.doesNotMatch(attributes, /\bsrc\s*=\s*["'](?!https:\/\/)/i, 'Scripts must be inline or use a CDN');
  return '';
});
assert.match(html, /<script\b[^>]*type="module"[^>]*>\s*[^<\s]/i, 'Build must contain inline JavaScript');
assert.match(envelope, /<style\b[^>]*>/i, 'Build must contain inline CSS');
assert.doesNotMatch(envelope, /<link\b[^>]*\bhref\s*=\s*["'](?!https:\/\/)/i, 'Stylesheets must be inline or use a CDN');
assert.match(html, /monaco-editor@0\.52\.2/);
assert.match(html, /pyodide\/v0\.27\.7/);
assert.match(html, /cdn\.jsdelivr\.net\/npm\/react@\d/);
assert.match(html, /cdn\.jsdelivr\.net\/npm\/react-dom@\d/);
assert.match(html, /const workerSource/);
