/* =====================================================================
   VisiTap — Worker Cloudflare (API de l'espace de modification)
   ---------------------------------------------------------------------
   Le site reste un site statique : ce Worker ne répond QU'aux adresses
   /api/* (voir "run_worker_first" dans wrangler.jsonc). Tout le reste
   (profils, photos, config.js, /modifier) est servi tel quel.

   GET  /api/profile/<slug>   → modifications publiques du profil (ou 404)
   POST /api/login   {code}   → profil lié au code (ou erreur)
   POST /api/save    {code, data} → enregistre les champs autorisés
   ===================================================================== */

// Seuls ces champs peuvent être enregistrés (jamais slug, thème, photos, icônes, mise en page).
// Les règles d'affichage (pas d'ajout ni de suppression d'éléments, texte principal jamais vide)
// sont appliquées par le site lui-même : voir vtApply() dans index.html.
const SIMPLE = ['firstName', 'lastName', 'profession', 'company', 'description', 'phone', 'phone2',
  'whatsapp', 'whatsappMessage', 'email', 'address', 'mapsUrl', 'website', 'appointmentUrl',
  'appointmentLabel', 'googleReviewsUrl', 'instagram', 'facebook', 'tiktok', 'linkedin', 'youtube',
  'x', 'snapchat', 'pinterest', 'servicesTitle', 'badgesTitle', 'stepsTitle', 'companiesTitle',
  'whatsappLabel', 'whatsappSubtitle', 'badgesIntro', 'fleetTitle', 'tapTarget'];
const LISTS = {
  actions: ['label', 'sub', 'url', 'copy'],
  badges: ['label', 'sub', 'url'],
  hours: ['days', 'time', 'note'],
  steps: ['title', 'text'],
  companies: ['name', 'text', 'url', 'tags'],
  otherSocials: ['url'],
  fleet: ['label', 'sub'],
  chipGroups: ['title', 'items'],
  badgeGroups: ['title', 'badges']
};
// Versions traduites (i18n) : textes seulement, jamais les liens ni les numéros.
const TR_SIMPLE = ['firstName', 'lastName', 'profession', 'company', 'description', 'address',
  'whatsappMessage', 'servicesTitle', 'badgesTitle', 'stepsTitle', 'companiesTitle',
  'whatsappLabel', 'whatsappSubtitle', 'badgesIntro', 'fleetTitle'];
const TR_LANGS = ['fr', 'ar', 'en'];
const SUB_KEYS = { tags: 'strings', items: 'strings', badges: ['label', 'sub', 'url'] };
const URL_KEYS = ['url', 'mapsUrl', 'website', 'appointmentUrl', 'googleReviewsUrl'];
const MAX_ITEMS = 40;
const MAX_FAILURES = 5;          // codes faux autorisés…
const WINDOW_SECONDS = 15 * 60;  // …par tranche de 15 minutes et par adresse IP

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff'
};

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), { status, headers: { ...JSON_HEADERS, ...extra } });
}

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// « vt-4k9p 2xqm » → « VT4K9P2XQM » (espaces, tirets et minuscules acceptés)
function normCode(code) {
  return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function parseData(text) {
  try { const o = JSON.parse(text || '{}'); return o && typeof o === 'object' ? o : {}; }
  catch { return {}; }
}

class Invalid extends Error {}
function text(v, key, max) {
  if (v === null || v === undefined) return '';
  if (typeof v !== 'string') throw new Invalid('Champ invalide : ' + key);
  v = v.replace(/\r\n/g, '\n').trim();
  if (v.length > max) throw new Invalid('Texte trop long (' + max + ' caractères maximum).');
  if (v && URL_KEYS.includes(key) && !/^(https:\/\/|tel:|mailto:)/i.test(v)) throw new Invalid('Un lien doit commencer par https://');
  if (key === 'tapTarget' && !['', 'profile', 'instagram', 'tiktok', 'facebook', 'youtube', 'googleReviews', 'whatsapp', 'website'].includes(v)) throw new Invalid('Choix invalide.');
  if (v && key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new Invalid('Adresse e-mail invalide.');
  return v;
}
function list(v, key) {
  if (!Array.isArray(v)) throw new Invalid('Liste invalide : ' + key);
  if (v.length > MAX_ITEMS) throw new Invalid('Liste trop longue : ' + key);
  return v;
}
function obj(e, keys, where) {
  if (typeof e === 'string') return text(e, where, 300);   // élément simple (étape, mot-clé)
  if (!e || typeof e !== 'object' || Array.isArray(e)) return {};
  const out = {};
  for (const k of keys) {
    if (!(k in e)) continue;
    const sub = SUB_KEYS[k];
    if (sub === 'strings') out[k] = list(e[k], k).map(x => text(x, k, 120));
    else if (Array.isArray(sub)) out[k] = list(e[k], k).map(x => obj(x, sub, k));
    else out[k] = text(e[k], k, k === 'text' ? 600 : 300);
  }
  return out;
}

// Ne garde que les champs autorisés, en texte, à la bonne longueur.
function clean(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: 'Données invalides.' };
  try {
    const out = {};
    for (const k of SIMPLE) if (k in input) out[k] = text(input[k], k, k === 'description' ? 1500 : 500);
    for (const [k, keys] of Object.entries(LISTS)) if (k in input) out[k] = list(input[k], k).map(e => obj(e, keys, k));
    if (input.team && typeof input.team === 'object') {
      const t = obj(input.team, ['label', 'subtitle', 'message'], 'team');
      if ('members' in input.team) t.members = list(input.team.members, 'members').map(m => obj(m, ['name', 'role', 'whatsapp'], 'members'));
      out.team = t;
    }
    if (input.i18n && typeof input.i18n === 'object' && !Array.isArray(input.i18n)) {
      out.i18n = {};
      for (const l of TR_LANGS) {
        const e = input.i18n[l];
        if (!e || typeof e !== 'object' || Array.isArray(e)) continue;
        const t = {};
        for (const k of TR_SIMPLE) if (k in e) t[k] = text(e[k], k, k === 'description' ? 1500 : 500);
        for (const [k, keys] of Object.entries(LISTS)) {
          if (k in e) t[k] = list(e[k], k).map(x => obj(x, keys.filter(n => n !== 'url' && n !== 'copy'), k));
        }
        out.i18n[l] = t;
      }
    }
    return { data: out };
  } catch (e) {
    if (e instanceof Invalid) return { error: e.message };
    throw e;
  }
}

async function readJson(request) {
  if (!(request.headers.get('Content-Type') || '').includes('application/json')) return null;
  const text = await request.text();
  if (text.length > 60000) return null;
  try { return JSON.parse(text); } catch { return null; }
}

// Anti-essais : bloque une IP après MAX_FAILURES codes faux dans la fenêtre.
async function isBlocked(db, ip) {
  const now = Math.floor(Date.now() / 1000);
  const row = await db.prepare('SELECT window_start, failures FROM attempts WHERE ip = ?').bind(ip).first();
  return !!(row && now - row.window_start < WINDOW_SECONDS && row.failures >= MAX_FAILURES);
}
async function recordFailure(db, ip) {
  const now = Math.floor(Date.now() / 1000);
  await db.prepare(
    `INSERT INTO attempts (ip, window_start, failures) VALUES (?1, ?2, 1)
     ON CONFLICT(ip) DO UPDATE SET
       failures = CASE WHEN ?2 - window_start >= ?3 THEN 1 ELSE failures + 1 END,
       window_start = CASE WHEN ?2 - window_start >= ?3 THEN ?2 ELSE window_start END`
  ).bind(ip, now, WINDOW_SECONDS).run();
}

// Vérifie le code ; renvoie le slug lié, ou une réponse d'erreur.
async function checkCode(env, request, code) {
  const ip = request.headers.get('CF-Connecting-IP') || 'inconnu';
  if (await isBlocked(env.DB, ip)) {
    return { error: json({ ok: false, error: 'Trop d\'essais. Réessayez dans 15 minutes.' }, 429) };
  }
  const c = normCode(code);
  const row = c.length >= 8
    ? await env.DB.prepare('SELECT slug FROM codes WHERE code_hash = ? AND active = 1').bind(await sha256(c)).first()
    : null;
  if (!row) {
    await recordFailure(env.DB, ip);
    return { error: json({ ok: false, error: 'Code incorrect.' }, 401) };
  }
  return { slug: row.slug };
}

async function getProfileData(db, slug) {
  const row = await db.prepare('SELECT data, updated_at FROM profiles WHERE slug = ?').bind(slug).first();
  return row ? { data: parseData(row.data), updatedAt: row.updated_at } : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      // Lecture publique : uniquement les champs déjà publics du profil.
      const m = path.match(/^\/api\/profile\/([a-z0-9][a-z0-9_-]{0,80})$/);
      if (m && request.method === 'GET') {
        const p = await getProfileData(env.DB, m[1]);
        if (!p) return json({ ok: false }, 404, { 'Cache-Control': 'public, max-age=30' });
        return json({ ok: true, data: p.data, updatedAt: p.updatedAt }, 200, { 'Cache-Control': 'public, max-age=30' });
      }

      if (path === '/api/login' && request.method === 'POST') {
        const body = await readJson(request);
        if (!body) return json({ ok: false, error: 'Requête invalide.' }, 400);
        const r = await checkCode(env, request, body.code);
        if (r.error) return r.error;
        const p = await getProfileData(env.DB, r.slug);
        return json({ ok: true, slug: r.slug, data: p ? p.data : {}, updatedAt: p ? p.updatedAt : null });
      }

      if (path === '/api/save' && request.method === 'POST') {
        const body = await readJson(request);
        if (!body) return json({ ok: false, error: 'Requête invalide.' }, 400);
        const r = await checkCode(env, request, body.code);
        if (r.error) return r.error;
        const c = clean(body.data);
        if (c.error) return json({ ok: false, error: c.error }, 400);
        const old = await getProfileData(env.DB, r.slug);
        const merged = c.data;
        await env.DB.batch([
          env.DB.prepare('INSERT INTO history (slug, data) VALUES (?, ?)').bind(r.slug, JSON.stringify(old ? old.data : {})),
          env.DB.prepare(
            `INSERT INTO profiles (slug, data, updated_at) VALUES (?1, ?2, datetime('now'))
             ON CONFLICT(slug) DO UPDATE SET data = ?2, updated_at = datetime('now')`
          ).bind(r.slug, JSON.stringify(merged))
        ]);
        return json({ ok: true, slug: r.slug, data: merged });
      }

      // Questionnaires clients (page /questionnaire-…) : lecture et enregistrement avec la clé secrète du lien.
      // Seule l'empreinte de la clé est en base ; une clé inconnue ne crée jamais rien.
      if (path === '/api/form' && request.method === 'POST') {
        const body = await readJson(request);
        if (!body || typeof body.key !== 'string' || body.key.length < 20 || body.key.length > 80) return json({ ok: false, error: 'Lien non reconnu.' }, 404);
        const hash = await sha256(body.key);
        if (body.set === undefined) {
          const row = await env.DB.prepare('SELECT data FROM forms WHERE key_hash = ?').bind(hash).first();
          return row ? json({ ok: true, data: JSON.parse(row.data) }) : json({ ok: false, error: 'Lien non reconnu.' }, 404);
        }
        const entries = body.set && typeof body.set === 'object' ? Object.entries(body.set) : [];
        if (!entries.length || entries.length > 60 || !entries.every(([k, v]) => /^[a-z0-9_]{1,40}$/.test(k) && typeof v === 'string' && v.length <= 4000)) {
          return json({ ok: false, error: 'Requête invalide.' }, 400);
        }
        const r = await env.DB.prepare(
          "UPDATE forms SET data = json_patch(data, ?2), updated_at = datetime('now') WHERE key_hash = ?1 AND length(data) < 600000"
        ).bind(hash, JSON.stringify(Object.fromEntries(entries))).run();
        return r.meta.changes ? json({ ok: true }) : json({ ok: false, error: 'Lien non reconnu.' }, 404);
      }

      return json({ ok: false, error: 'Adresse inconnue.' }, 404);
    } catch (e) {
      console.error('[VisiTap API]', e);
      return json({ ok: false, error: 'Erreur du serveur. Réessayez.' }, 500);
    }
  }
};
