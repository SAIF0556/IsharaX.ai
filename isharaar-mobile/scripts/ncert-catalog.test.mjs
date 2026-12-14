// The Drive-folder walker behind `npm run ncert:catalog`, with a fake Drive. Run: npm run test:scripts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildCatalog, classOf, describe as describeFile, mediumOf, pool, withRetry } from './ncert-catalog.mjs';

const FOLDER = 'application/vnd.google-apps.folder';
const dir = (id, name) => ({ id, name, mimeType: FOLDER });
const pdf = (id, name, size = 1000) => ({ id, name, mimeType: 'application/pdf', size: String(size) });

const TREE = {
  root: [dir('c1', 'Class 1'), dir('c6', 'Class 6'), { id: 'x', name: '.DS_Store', mimeType: 'file' }],
  c1: [dir('c1e', 'English'), dir('c1h', 'Hindi'), dir('c1o', 'Urdu')],
  c1e: [dir('c1es', 'Mathematics')],
  c1es: [dir('c1eb', 'Joyful Mathematics')],
  c1eb: [pdf('a1', 'aejm101.pdf'), pdf('a2', 'aejm1ps.pdf'), pdf('a3', 'cover.jpg'), { id: 'a4', name: 'aejm1gl.pdf', mimeType: 'application/pdf', size: '0' }, pdf('a5', 'bad name.pdf')],
  c1h: [],
  c6: [dir('c6h', 'Hindi')],
  c6h: [dir('c6hs', 'Science')],
  c6hs: [dir('c6hb', 'Jigyasa')],
  c6hb: [],
};
const list = async id => TREE[id] ?? [];

test('reads class and medium from the folder names', () => {
  assert.equal(classOf('Class 6'), 6);
  assert.equal(classOf('Class_6_Books'), 6);
  assert.equal(classOf('Class 12'), 12);
  assert.equal(classOf('Classics'), null);
  assert.equal(mediumOf('English'), 'en');
  assert.equal(mediumOf(' hindi '), 'hi');
  assert.equal(mediumOf('Urdu'), null);
});

test('labels chapters from the NCERT file code, with the book title', () => {
  assert.deepEqual(describeFile('fhgp106.pdf', 'Ganita Prakash', 'hi'), { title: 'Ganita Prakash – Chapter 6', lang: 'hi' });
  assert.deepEqual(describeFile('aemr110.pdf', 'Mridang', 'en'), { title: 'Mridang – Chapter 10', lang: 'en' });
  assert.equal(describeFile('fhgp1ps.pdf', 'Ganita Prakash', 'hi').title, 'Ganita Prakash – Preface');
  assert.deepEqual(describeFile('notes.pdf', 'Poorvi', 'en'), { title: 'Poorvi – notes', lang: 'en' });
  assert.equal(describeFile('cover.jpg', 'Poorvi', 'en'), null);
  assert.equal(describeFile('bad name.pdf', 'Poorvi', 'en'), null);
});

test('walks Class / medium / subject / book and reports what it skipped', async () => {
  const { classes, skipped } = await buildCatalog('root', list, async () => 'shared', async () => 5000);
  assert.deepEqual(Object.keys(classes), ['1', '6']);
  const book = { subject: 'Mathematics', book: 'Joyful Mathematics', lang: 'en', medium: 'en' };
  assert.deepEqual(classes['1'], [
    { driveId: 'a1', file: 'aejm101.pdf', ...book, title: 'Joyful Mathematics – Chapter 1', bytes: 1000 },
    { driveId: 'a4', file: 'aejm1gl.pdf', ...book, title: 'Joyful Mathematics – Glossary', bytes: 5000 },
    { driveId: 'a2', file: 'aejm1ps.pdf', ...book, title: 'Joyful Mathematics – Preface', bytes: 1000 },
  ]);
  assert.deepEqual(classes['6'], []);
  assert.deepEqual(skipped, ['Class 1/Urdu: not "English" or "Hindi"', 'Class 6/Hindi/Science/Jigyasa: no PDF files']);
});

test('fetches missing sizes with bounded concurrency', async () => {
  let inFlight = 0;
  let peak = 0;
  const sizeOf = async id => {
    inFlight++;
    peak = Math.max(peak, inFlight);
    await new Promise(r => setTimeout(r, 5));
    inFlight--;
    return id.length * 100;
  };
  const { classes } = await buildCatalog('root', list, async () => 'shared', sizeOf, 2);
  assert.ok(peak <= 2 && peak >= 1);
  assert.equal(classes['1'].find(b => b.driveId === 'a4').bytes, 200);
});

test('a size that cannot be fetched fails the whole run (no partial catalog)', async () => {
  await assert.rejects(buildCatalog('root', list, async () => 'shared', async () => { throw new Error('429'); }, 3), /429/);
});

test('pool runs every item; withRetry backs off then gives up', async () => {
  const seen = [];
  await pool([1, 2, 3, 4, 5], 2, async n => { seen.push(n); });
  assert.deepEqual(seen.sort(), [1, 2, 3, 4, 5]);
  let calls = 0;
  const waits = [];
  const sleep = async ms => { waits.push(ms); };
  assert.equal(await withRetry(async () => { if (++calls < 3) { throw new Error('x'); } return 'ok'; }, { sleep, baseMs: 100 }), 'ok');
  assert.equal(waits.length, 2);
  assert.ok(waits[1] >= 200);
  await assert.rejects(withRetry(async () => { throw new Error('nope'); }, { tries: 2, sleep }), /nope/);
});

test('keeps one copy of a file uploaded twice to the same book folder', async () => {
  const tree = { ...TREE, c1eb: [pdf('a1', 'aejm101.pdf'), pdf('a9', 'aejm101.pdf')] };
  const { classes, skipped } = await buildCatalog('root', async id => tree[id] ?? [], async () => 'shared');
  assert.deepEqual(classes['1'].map(b => b.driveId), ['a1']);
  assert.ok(skipped.some(line => line.includes('aejm101.pdf: uploaded twice')));
});

test('deduplicates across mediums/subjects colliding on the phone path and reports zero-size rows in skipped', async () => {
  const tree = {
    root: [dir('c2', 'Class 2')],
    c2: [dir('c2e', 'English'), dir('c2h', 'Hindi')],
    c2e: [dir('c2es', 'Social Science')],
    c2h: [dir('c2hs', 'Social-Science')],
    c2es: [dir('c2eb', 'Book A')],
    c2hs: [dir('c2hb', 'Book B')],
    c2eb: [pdf('b1', 'fhes101.pdf'), { id: 'b2', name: 'fhes102.pdf', mimeType: 'application/pdf', size: '0' }],
    c2hb: [pdf('b3', 'fhes101.pdf')],
  };
  const { classes, skipped } = await buildCatalog('root', async id => tree[id] ?? [], async () => 'shared', async () => 0);
  assert.deepEqual(classes['2'].map(b => b.driveId), ['b1']);
  assert.ok(skipped.some(line => line.includes('Class 2/Hindi/Social-Science/Book B/fhes101.pdf: uploaded twice')));
  assert.ok(skipped.some(line => line.includes('Social Science/fhes102.pdf: size unknown, left out')));
});
