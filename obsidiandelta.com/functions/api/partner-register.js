// POST /api/partner-register — Cloudflare Pages Function behind the partner
// registration form on /partners/ (and the WebMCP register_partner tool).
//
// It validates the submission and stores it using whatever binding this Pages
// project already has, probed at runtime (no binding is created here). It never
// returns a secret and never names a vendor. Guards, in order:
//   1. honeypot  — a hidden "company_fax" field; if filled, we 200 silently.
//   2. Turnstile — verified only if TURNSTILE_SECRET is configured.
//   3. rate limit — per-IP, best-effort, only if a KV binding exists.
//   4. validation — required fields, email shape, ISO 3166-1 country.
// Storage: a KV namespace (first of PARTNERS / PARTNER_REGISTRATIONS / OD_KV / KV)
// or a D1 database (first of DB / PARTNERS_DB / OD_DB). If none exists the
// submission is still accepted and emailed (if Resend is configured) so nothing is
// lost; the response flags that durable storage was unavailable.
// Notification: emailed to jason@obsidiandelta.com via Resend only if RESEND_API_KEY
// is set. Missing keys are not an error — the form still works.
//
// See state/reports-cloud-inbox/2026-12/od-agency-pricebook-20261218.md for the
// bindings this expects and the ones to create before go-live.

const ISO_A2 = new Set(('AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BV BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW').split(' '));

const SERVICES = new Set(['web_build', 'hosting', 'tier2', 'tier3', 'telephony', 'screens', 'seo', 'training']);

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const emailish = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

function pickKV(env) {
  for (const n of ['PARTNERS', 'PARTNER_REGISTRATIONS', 'OD_KV', 'KV']) {
    if (env[n] && typeof env[n].put === 'function') return { name: n, kv: env[n] };
  }
  return null;
}
function pickD1(env) {
  for (const n of ['DB', 'PARTNERS_DB', 'OD_DB']) {
    if (env[n] && typeof env[n].prepare === 'function') return { name: n, db: env[n] };
  }
  return null;
}

async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return { ok: true, skipped: true };
  if (!token) return { ok: false };
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const d = await r.json();
    return { ok: !!d.success };
  } catch (_) {
    return { ok: false };
  }
}

async function rateLimited(kv, ip) {
  if (!kv || !ip) return false;
  const key = 'rl:' + ip;
  try {
    const n = parseInt((await kv.get(key)) || '0', 10);
    if (n >= 8) return true; // 8 submissions / hour / IP
    await kv.put(key, String(n + 1), { expirationTtl: 3600 });
  } catch (_) {}
  return false;
}

async function notify(env, record) {
  if (!env.RESEND_API_KEY) return { sent: false, skipped: true };
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'authorization': 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.RESEND_FROM || 'Obsidian Delta <partners@obsidiandelta.com>',
        to: ['jason@obsidiandelta.com'],
        subject: 'New partner registration: ' + (record.legal_name || 'unnamed'),
        text:
          'A new partner registration arrived.\n\n' +
          Object.entries(record).map(([k, v]) => k + ': ' + (Array.isArray(v) ? v.join(', ') : v)).join('\n'),
      }),
    });
    return { sent: r.ok };
  } catch (_) {
    return { sent: false };
  }
}

export async function onRequestPost({ request, env }) {
  let form;
  const ct = request.headers.get('content-type') || '';
  try {
    if (ct.includes('application/json')) {
      const b = await request.json();
      form = { get: (k) => b[k], getAll: (k) => (Array.isArray(b[k]) ? b[k] : b[k] != null ? [b[k]] : []) };
    } else {
      const fd = await request.formData();
      form = fd;
    }
  } catch (_) {
    return json({ ok: false, error: 'Could not read the submission.' }, 400);
  }

  // 1. Honeypot — a bot filled the hidden field. Accept silently.
  if (str(form.get('company_fax'), 100)) return json({ ok: true });

  const ip = request.headers.get('cf-connecting-ip') || '';

  // 2. Turnstile (only enforced when a secret is configured).
  const ts = await verifyTurnstile(env, str(form.get('cf-turnstile-response'), 4000), ip);
  if (!ts.ok) return json({ ok: false, error: 'Verification failed. Please try again.' }, 403);

  // 3. Rate limit (best-effort; needs a KV binding).
  const kvPick = pickKV(env);
  if (await rateLimited(kvPick && kvPick.kv, ip)) {
    return json({ ok: false, error: 'Too many submissions. Please try again later.' }, 429);
  }

  // 4. Validate.
  const country = str(form.get('country'), 2).toUpperCase();
  const consent = str(form.get('consent'), 10).toLowerCase();
  const email = str(form.get('contact_email'), 200);
  const errors = [];
  if (!str(form.get('legal_name'), 200)) errors.push('legal name');
  if (!str(form.get('contact_name'), 160)) errors.push('contact name');
  if (!emailish(email)) errors.push('a valid email');
  if (!str(form.get('contact_phone'), 40)) errors.push('phone');
  if (!ISO_A2.has(country)) errors.push('a valid country');
  if (consent !== 'yes' && consent !== 'true' && consent !== 'on') errors.push('consent');
  if (errors.length) {
    return json({ ok: false, error: 'Please provide ' + errors.join(', ') + '.' }, 400);
  }

  const languages = form.getAll('languages').map((v) => str(v, 60)).filter(Boolean).slice(0, 60);
  const served = form.getAll('countries_served').map((v) => str(v, 2).toUpperCase()).filter((c) => ISO_A2.has(c)).slice(0, 260);
  const services = form.getAll('services').map((v) => str(v, 20)).filter((s) => SERVICES.has(s));

  const record = {
    legal_name: str(form.get('legal_name'), 200),
    trading_name: str(form.get('trading_name'), 200),
    website: str(form.get('website'), 300),
    year_founded: str(form.get('year_founded'), 4),
    team_size: str(form.get('team_size'), 40),
    contact_name: str(form.get('contact_name'), 160),
    contact_role: str(form.get('contact_role'), 160),
    contact_email: email,
    contact_phone: str(form.get('contact_phone'), 40),
    country,
    region: str(form.get('region'), 160),
    locality: str(form.get('locality'), 160),
    postal_code: str(form.get('postal_code'), 40),
    street_address: str(form.get('street_address'), 240),
    timezone: str(form.get('timezone'), 60),
    currency: str(form.get('currency'), 3).toUpperCase(),
    languages,
    countries_served: served,
    services,
    industries: str(form.get('industries'), 300),
    certifications: str(form.get('certifications'), 300),
    portfolio: str(form.get('portfolio'), 600),
    referral: str(form.get('referral'), 200),
    notes: str(form.get('notes'), 2000),
    ip,
    user_agent: str(request.headers.get('user-agent'), 300),
    received_at: new Date().toISOString(),
  };

  // Store in whatever binding exists.
  const id = (crypto.randomUUID && crypto.randomUUID()) || String(Date.now());
  let stored = false;
  let storage = 'none';
  const d1 = pickD1(env);
  if (d1) {
    try {
      await d1.db
        .prepare('INSERT INTO partner_registrations (id, received_at, country, payload) VALUES (?1, ?2, ?3, ?4)')
        .bind(id, record.received_at, country, JSON.stringify(record))
        .run();
      stored = true;
      storage = 'd1:' + d1.name;
    } catch (_) {}
  }
  if (!stored && kvPick) {
    try {
      await kvPick.kv.put('partner:' + record.received_at + ':' + id, JSON.stringify(record));
      stored = true;
      storage = 'kv:' + kvPick.name;
    } catch (_) {}
  }

  const mail = await notify(env, record);

  // If nothing durable caught it and no mail went out, tell the client plainly.
  if (!stored && !mail.sent) {
    return json(
      { ok: false, error: 'We could not store your registration right now. Please email jason@obsidiandelta.com.' },
      503,
    );
  }

  return json({ ok: true, id, stored, storage, notified: !!mail.sent });
}

// Anything other than POST.
export async function onRequest({ request }) {
  if (request.method === 'POST') return; // handled by onRequestPost
  return json({ ok: false, error: 'Use POST.' }, 405);
}
