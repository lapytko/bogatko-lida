// Stage 4 tests: api.js request/timeout + per-source status. Run: node --test frontend/tests
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Mock browser globals used by config.js
globalThis.document = {
  querySelector: (sel) => sel.includes('api-base-url') ? { content: 'http://127.0.0.1:1399/api' } : null,
};

const { loadAllData } = await import('../assets/js/modules/api.js');

test('loadAllData: returns ok status for each source with data', async () => {
  const calls = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    const body = { data: [{ id: 1, documentId: 'd1', name: 'X' }] };
    return { ok: true, status: 200, statusText: 'OK', json: async () => body, text: async () => JSON.stringify(body) };
  };
  const res = await loadAllData();
  for (const k of ['homepage', 'siteSettings', 'services', 'portfolio', 'gallery', 'reviews', 'training', 'faqs']) {
    assert.ok(res[k], `missing ${k}`);
    assert.ok(['ok', 'empty', 'error'].includes(res[k].status), `bad status ${k}`);
  }
  assert.equal(res.services.status, 'ok');
  assert.ok(calls.length >= 8);
});

test('loadAllData: empty response -> empty status', async () => {
  globalThis.fetch = async () => ({ ok: true, status: 200, statusText: 'OK', json: async () => ({ data: [] }), text: async () => '{"data":[]}' });
  const res = await loadAllData();
  assert.equal(res.services.status, 'empty');
  assert.equal(res.faqs.status, 'empty');
});

test('loadAllData: HTTP error -> error status, no ReferenceError', async () => {
  globalThis.fetch = async () => ({ ok: false, status: 500, statusText: 'Server Error', json: async () => ({}), text: async () => 'boom' });
  const res = await loadAllData();
  assert.equal(res.homepage.status, 'error');
  assert.ok(res.homepage.error);
});

test('timeout: AbortError surfaces as timeout message, no ReferenceError', async () => {
  globalThis.fetch = async (url, opts) => {
    // simulate abort
    const err = new Error('aborted');
    err.name = 'AbortError';
    throw err;
  };
  const res = await loadAllData();
  assert.equal(res.services.status, 'error');
  assert.match(res.services.error, /timeout/i);
});