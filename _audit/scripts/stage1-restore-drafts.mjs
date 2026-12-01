// Stage 1: diagnose + restore draft versions via Strapi 5 Document Service (HTTP CM API).
// Modes: --dry-run (default) | --apply. Uses admin token from _audit/work/.admin-credentials.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIT = path.resolve(__dirname, '..');
const STAGE1 = path.join(AUDIT, 'stage1');
fs.mkdirSync(STAGE1, { recursive: true });

const BASE = process.env.CM_BASE || 'http://127.0.0.1:1399';
const cred = fs.readFileSync(path.join(AUDIT, 'work', '.admin-credentials'), 'utf8').trim();
const [email, password] = cred.split(/:(.+)/s);

const UIDS = {
  'api::homepage.homepage': { kind: 'single', table: 'homepage' },
  'api::site-setting.site-setting': { kind: 'single', table: 'site_settings' },
  'api::service.service': { kind: 'collection', table: 'services' },
  'api::portfolio-work.portfolio-work': { kind: 'collection', table: 'portfolio_works' },
  'api::gallery-image.gallery-image': { kind: 'collection', table: 'gallery_images' },
  'api::review.review': { kind: 'collection', table: 'reviews' },
  'api::training-course.training-course': { kind: 'collection', table: 'training_courses' },
  'api::faq.faq': { kind: 'collection', table: 'faqs' },
};

const APPLY = process.argv.includes('--apply');
const log = [];
function L(...a) { const s = a.join(' '); log.push(s); console.log(s); }

async function login() {
  const r = await fetch(`${BASE}/admin/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const j = await r.json();
  if (!r.ok || !j.data?.token) throw new Error(`login failed ${r.status}: ${JSON.stringify(j)}`);
  return j.data.token;
}

async function cmGet(token, uid, kind, documentId, status) {
  const base = `${BASE}/content-manager/${kind === 'single' ? 'single-types' : 'collection-types'}/${uid}`;
  const url = (documentId && kind !== 'single') ? `${base}/${documentId}?status=${status}` : `${base}?status=${status}`;
  const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  const j = await r.json().catch(() => ({}));
  return { http: r.status, body: j };
}

async function cmUpdate(token, uid, kind, documentId, data) {
  const base = `${BASE}/content-manager/${kind === 'single' ? 'single-types' : 'collection-types'}/${uid}`;
  const url = (documentId && kind !== 'single') ? `${base}/${documentId}` : base;
  const r = await fetch(url, {
    method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ data }),
  });
  const j = await r.json().catch(() => ({}));
  return { http: r.status, body: j };
}

function pickScalar(body) {
  // find first scalar (non-object/array) field in data
  const d = body?.data || {};
  for (const [k, v] of Object.entries(d)) {
    if (v === null || typeof v !== 'object') return { field: k, value: v };
  }
  return null;
}

function isEmptyDraft(body) {
  if (!body) return true;
  if (body.data !== undefined) {
    if (body.data === null) return true;
    if (typeof body.data === 'object' && !Array.isArray(body.data)) return Object.keys(body.data).length === 0;
    if (Array.isArray(body.data)) return body.data.length === 0;
  }
  if (body.results !== undefined) return !Array.isArray(body.results) || body.results.length === 0;
  return true;
}

const token = await login();
L(`logged in, apply=${APPLY}`);

// ---- Diagnosis ----
const diagnosis = {};
for (const [uid, meta] of Object.entries(UIDS)) {
  const pub = await cmGet(token, uid, meta.kind, null, 'published');
  const pubBody = pub.body || {};
  const pubData = pubBody.data ?? pubBody.results;
  const docs = meta.kind === 'single'
    ? (pubData && !Array.isArray(pubData) ? [{ documentId: pubData.documentId, id: pubData.id }] : [])
    : (Array.isArray(pubData) ? pubData.map(d => ({ documentId: d.documentId, id: d.id })) : []);
  diagnosis[uid] = { kind: meta.kind, docs: [] };
  for (const d of docs) {
    const draft = await cmGet(token, uid, meta.kind, d.documentId, 'draft');
    const draftEmpty = isEmptyDraft(draft.body);
    diagnosis[uid].docs.push({ documentId: d.documentId, id: d.id, draftEmpty, draftHttp: draft.http });
  }
}
fs.writeFileSync(path.join(STAGE1, 'before.json'), JSON.stringify(diagnosis, null, 2));
L('diagnosis written to before.json');
const needDraft = [];
for (const [uid, info] of Object.entries(diagnosis)) {
  for (const d of info.docs) if (d.draftEmpty) needDraft.push({ uid, ...d, kind: info.kind });
}
L(`documents needing draft: ${needDraft.length}`);

// ---- Method test on ONE collection doc (first needing draft) ----
let method = 'update';
if (needDraft.length) {
  const t = needDraft.find(x => x.kind === 'collection') || needDraft[0];
  const pub = await cmGet(token, t.uid, t.kind, t.documentId, 'published');
  const scalar = pickScalar(pub.body);
  if (scalar) {
    // method A: update with same scalar value
    const upd = await cmUpdate(token, t.uid, t.kind, t.documentId, { [scalar.field]: scalar.value });
    const after = await cmGet(token, t.uid, t.kind, t.documentId, 'draft');
    const afterEmpty = isEmptyDraft(after.body);
    L(`method test (update) on ${t.uid}/${t.documentId}: update http=${upd.http}, draft still empty=${afterEmpty}`);
    method = afterEmpty ? 'discardDraft' : 'update';
    // If update worked, record. If not, we'll note.
  }
}
L(`selected method: ${method}`);

// ---- Restore ----
const restored = [];
const deferred = [];
if (APPLY) {
  for (const t of needDraft) {
    try {
      if (method === 'update') {
        const pub = await cmGet(token, t.uid, t.kind, t.documentId, 'published');
        const scalar = pickScalar(pub.body);
        if (!scalar) { deferred.push({ ...t, reason: 'no scalar field to update' }); continue; }
        // site-setting may fail on required coordinates validation
        const upd = await cmUpdate(token, t.uid, t.kind, t.documentId, { [scalar.field]: scalar.value });
        if (upd.http >= 400) { deferred.push({ ...t, reason: `update http ${upd.http}: ${JSON.stringify(upd.body).slice(0,200)}` }); continue; }
      }
      const after = await cmGet(token, t.uid, t.kind, t.documentId, 'draft');
      const ok = !isEmptyDraft(after.body);
      if (ok) restored.push({ uid: t.uid, documentId: t.documentId });
      else deferred.push({ ...t, reason: 'draft still empty after update' });
    } catch (e) {
      deferred.push({ ...t, reason: String(e) });
    }
  }
}
const result = { method, needDraft: needDraft.length, restored, deferred, apply: APPLY };
fs.writeFileSync(path.join(STAGE1, 'restore-result.json'), JSON.stringify(result, null, 2));
fs.writeFileSync(path.join(STAGE1, 'restore-drafts.log'), log.join('\n'));
L(`restored=${restored.length} deferred=${deferred.length}`);