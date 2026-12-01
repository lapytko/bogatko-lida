// Stage 4 tests: strapi.js media/normalize helpers. Run: node --test frontend/tests
import { test } from 'node:test';
import assert from 'node:assert/strict';

globalThis.document = {
  querySelector: (sel) => sel.includes('api-base-url') ? { content: 'http://127.0.0.1:1337/api' } : null,
};

const { mediaUrl, srcset, normalizeEntry, normalizeList } = await import('../assets/js/modules/strapi.js');

test('mediaUrl: null/undefined -> null', () => {
  assert.equal(mediaUrl(null), null);
  assert.equal(mediaUrl(undefined), null);
  assert.equal(mediaUrl({}), null);
});

test('mediaUrl: string passthrough', () => {
  assert.equal(mediaUrl('assets/images/x.webp'), 'assets/images/x.webp');
  assert.equal(mediaUrl('https://cdn.example.com/x.webp'), 'https://cdn.example.com/x.webp');
});

test('mediaUrl: relative url -> absolute with origin', () => {
  const u = mediaUrl({ url: '/uploads/a.webp' });
  assert.match(u, /^https?:\/\/[^/]+\/uploads\/a\.webp$/);
});

test('mediaUrl: absolute url untouched', () => {
  assert.equal(mediaUrl({ url: 'https://other.example.com/a.webp' }), 'https://other.example.com/a.webp');
});

test('srcset: builds from formats + original', () => {
  const m = { url: '/uploads/a.webp', width: 1200, formats: { small: { url: '/uploads/s.webp', width: 480 }, medium: { url: '/uploads/m.webp', width: 768 } } };
  const s = srcset(m);
  assert.ok(s.includes('480w'));
  assert.ok(s.includes('768w'));
  assert.ok(s.includes('1200w'));
});

test('srcset: undefined without formats', () => {
  assert.equal(srcset({ url: '/uploads/a.webp' }), undefined);
  assert.equal(srcset(null), undefined);
});

test('normalizeEntry: flat copy keeps id/documentId, no attributes key added', () => {
  const e = normalizeEntry({ id: 1, documentId: 'abc', name: 'X' });
  assert.equal(e.id, 1);
  assert.equal(e.documentId, 'abc');
  assert.equal(e.attributes, undefined);
});

test('normalizeList: handles data/results/array', () => {
  assert.deepEqual(normalizeList({ data: [{ id: 1 }] }).map(x => x.id), [1]);
  assert.deepEqual(normalizeList({ results: [{ id: 2 }] }).map(x => x.id), [2]);
  assert.deepEqual(normalizeList([{ id: 3 }]).map(x => x.id), [3]);
  assert.deepEqual(normalizeList(null), []);
});