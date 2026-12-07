const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { DatabaseSync } = require('node:sqlite');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
const source = js.slice(js.indexOf('const kinds='), js.indexOf('let lesson=school'));
const lessons = vm.runInNewContext(source + '\n;lessons', { structuredClone });
test('JavaScript parses; nine lessons and sandbox', () => {
  new vm.Script(js);
  assert.equal(lessons.length, 10);
  assert.equal(new Set(lessons.map(l => l.id)).size, 10);
  assert.equal((html.match(/<button data-lesson="\d+"/g) || []).length, 10);
  assert.match(html, /id="course-menu"/);
  assert.match(html, /id="account-dialog"/);
});
const normalize = rows => Array.from(rows, r => JSON.stringify(Array.from(r)));
for (const lesson of lessons.filter(l => l.id !== 'sandbox')) {
  for (const hidden of [false, true]) {
    test(lesson.id + (hidden ? ' / hidden dataset' : ' / example dataset'), () => {
      const db = new DatabaseSync(':memory:');
      try {
        const d = Object.fromEntries(lesson.tables.map(t => [t.name, { rows: hidden ? t.hidden : t.rows }]));
        for (const t of lesson.tables) {
          db.exec('CREATE TABLE "' + t.name + '" (' + t.columns.map(c => '"' + c.name + '" ' + c.type + (c.pk?' PRIMARY KEY':'') + (c.notNull?' NOT NULL':'') + (c.ref?' REFERENCES "'+c.ref[0]+'"("'+c.ref[1]+'")':'')).join(', ') + ')');
          const insert = db.prepare('INSERT INTO "' + t.name + '" VALUES (' + t.columns.map(() => '?').join(',') + ')');
          for (const row of d[t.name].rows) insert.run(...row);
        }
        const stmt = db.prepare(lesson.expectedSQL);
        const actual = normalize(stmt.all().map(row => Object.values(row)));
        const expected = normalize(lesson.expected(d));
        if (!lesson.ordered) { actual.sort(); expected.sort(); }
        assert.deepEqual(actual, expected);
        assert.equal(stmt.columns().length, lesson.expectedCols.length);
        assert.doesNotThrow(() => db.prepare(lesson.example('INNER')).all());
      } finally { db.close(); }
    });
  }
}
test('cloud limit measured in UTF-8 bytes', () => {
  const sizeGuard = js.slice(js.indexOf('function cloudPayload('), js.indexOf('async function pushRecord('));
  const encode = vm.runInNewContext('const MAX_CLOUD_BYTES=900*1024;'+sizeGuard+'\n;cloudPayload');
  const normal = {code:'SELECT * FROM produkty;', statements:[]};
  assert.equal(encode(normal), JSON.stringify(normal));
  assert.doesNotThrow(() => encode({value:'a'.repeat(900*1024-12)}));
  assert.throws(() => encode({value:'a'.repeat(900*1024)}), /za duża/);
  assert.throws(() => encode({value:'ą'.repeat(470000)}), /za duża/);
  assert.throws(() => encode({value:'😀'.repeat(240000)}), /za duża/);
});
