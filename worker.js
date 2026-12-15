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

// Seuls ces champs peuvent être modifiés par le client (jamais slug, thème, photos, mise en page).
const FIELDS = {
  firstName: 80, lastName: 80, profession: 120, company: 120,
  description: 1500,
  phone: 40, phone2: 40, whatsapp: 40, email: 120,
  address: 200, mapsUrl: 500, website: 300,
  instagram: 200, facebook: 200, tiktok: 200, linkedin: 200,
  youtube: 200, x: 200, snapchat: 200, pinterest: 200
};
const URL_FIELDS = ['mapsUrl', 'website'];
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

// Ne garde que les champs autorisés, en texte, à la bonne longueur.
function clean(input) {
  const out = {};
  if (!input || typeof input !== 'object') return { error: 'Données invalides.' };
  for (const [k, max] of Object.entries(FIELDS)) {
    if (!(k in input)) continue;
    let v = input[k];
    if (v === null || v === undefined) v = '';
    if (typeof v !== 'string') return { error: 'Champ invalide : ' + k };
    v = v.replace(/\r\n/g, '\n').trim();
    if (v.length > max) return { error: 'Texte trop long : ' + k + ' (' + max + ' caractères maximum).' };
    if (v && URL_FIELDS.includes(k) && !/^https:\/\//i.test(v)) return { error: 'Le lien doit commencer par https:// (' + k + ').' };
    if (v && k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { error: 'Adresse e-mail invalide.' };
    out[k] = v;
  }
  return { data: out };
}

async function readJson(request) {
  if (!(request.headers.get('Content-Type') || '').includes('application/json')) return null;
  const text = await request.text();
  if (text.length > 20000) return null;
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
        const merged = { ...(old ? old.data : {}), ...c.data };
        await env.DB.batch([
          env.DB.prepare('INSERT INTO history (slug, data) VALUES (?, ?)').bind(r.slug, JSON.stringify(old ? old.data : {})),
          env.DB.prepare(
            `INSERT INTO profiles (slug, data, updated_at) VALUES (?1, ?2, datetime('now'))
             ON CONFLICT(slug) DO UPDATE SET data = ?2, updated_at = datetime('now')`
          ).bind(r.slug, JSON.stringify(merged))
        ]);
        return json({ ok: true, slug: r.slug, data: merged });
      }

      return json({ ok: false, error: 'Adresse inconnue.' }, 404);
    } catch (e) {
      console.error('[VisiTap API]', e);
      return json({ ok: false, error: 'Erreur du serveur. Réessayez.' }, 500);
    }
  }
};
