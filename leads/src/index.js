// מערכת הלידים של קבוצת שורשים
// - POST /api/leads            ציבורי: קבלת פנייה מטופס ההתנדבות
// - /admin, /api/admin/*        מנהלים בלבד (Cloudflare Access): מסך הלידים
import { ADMIN_HTML, ADMIN_CSS, ADMIN_JS, CONTENT_JS } from "./admin-assets.js";
import { requireAdmin } from "./auth.js";
import { contentRoute } from "./content.js";

const STATUSES = ["new", "in_progress", "done", "not_relevant"];
const LIMITS = {
  bodyBytes: 20_000, // טופס בלבד; העלאת תמונות היא נתיב נפרד
  fields: 40,
  keyLength: 60,
  valueLength: 3_000,
  perIpPer10Min: 5,
};
// שדות שלא נשמרים בתוך fields
const RESERVED = new Set([
  "name", "phone", "email", "consent", "consent_text", "form", "page",
  "website", "cf-turnstile-response",
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    try {
      if (path === "/api/leads") {
        if (request.method === "OPTIONS") return preflight(request, env);
        if (request.method === "POST") return await createLead(request, env);
        return text("Method Not Allowed", 405);
      }

      if (path === "/" ) return Response.redirect(new URL("/admin", url).toString(), 302);

      if (path === "/admin" || path.startsWith("/admin/") || path.startsWith("/api/admin/")) {
        const admin = await requireAdmin(request, env);
        if (!admin) return text("נדרשת התחברות", 401);
        return await adminRoute(request, env, url, path, admin);
      }

      return text("Not Found", 404);
    } catch (err) {
      console.error(err);
      return json({ ok: false, error: "server_error" }, 500);
    }
  },
};

/* ---------------- קבלת פנייה ---------------- */

async function createLead(request, env) {
  const origin = request.headers.get("Origin");
  if (origin && !allowedOrigin(origin, env)) {
    return json({ ok: false, error: "origin_not_allowed" }, 403);
  }
  const cors = corsHeaders(origin, env);
  const wantsJson = (request.headers.get("Accept") || "").includes("application/json")
    || (request.headers.get("Content-Type") || "").includes("application/json");

  const len = Number(request.headers.get("Content-Length") || 0);
  if (len > LIMITS.bodyBytes) return json({ ok: false, error: "too_large" }, 413, cors);

  let data;
  try {
    data = await readBody(request);
  } catch {
    return json({ ok: false, error: "bad_body" }, 400, cors);
  }

  // מלכודת לבוטים: שדה נסתר שבן אדם לא ממלא. עונים "הצלחה" ולא שומרים.
  if (str(data.website)) return done(wantsJson, env, cors);

  // Turnstile, אם הוגדר
  if (env.TURNSTILE_SECRET) {
    const ok = await verifyTurnstile(env.TURNSTILE_SECRET, str(data["cf-turnstile-response"]), request);
    if (!ok) return json({ ok: false, error: "captcha_failed" }, 400, cors);
  }

  const name = clean(data.name, 120, false);
  const phone = clean(data.phone, 30, false);
  const email = clean(data.email, 200, false).toLowerCase();
  const errors = {};
  if (!name) errors.name = "required";
  if (!phone && !email) errors.phone = "phone_or_email_required";
  if (phone && !/^[+\d][\d\s\-()]{6,24}$/.test(phone)) errors.phone = "invalid";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "invalid";
  if (!truthy(data.consent)) errors.consent = "required";
  if (Object.keys(errors).length) return json({ ok: false, error: "invalid", fields: errors }, 422, cors);

  // כל שאר השדות
  const extra = {};
  let count = 0;
  for (const [k, v] of Object.entries(data)) {
    if (RESERVED.has(k)) continue;
    if (++count > LIMITS.fields) break;
    const key = clean(k, LIMITS.keyLength);
    if (!key) continue;
    extra[key] = Array.isArray(v) ? v.map((x) => clean(x, LIMITS.valueLength)) : clean(v, LIMITS.valueLength);
  }

  // הגבלת קצב לפי IP (מגובב, לא נשמרת הכתובת עצמה)
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const ipHash = await sha256(`${env.IP_SALT || ""}:${ip}`);
  const since = new Date(Date.now() - 10 * 60_000).toISOString();
  const recent = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM leads WHERE ip_hash = ? AND created_at > ?"
  ).bind(ipHash, since).first();
  if (recent && recent.n >= LIMITS.perIpPer10Min) {
    return json({ ok: false, error: "rate_limited" }, 429, cors);
  }

  const form = clean(data.form, 40) || "volunteer";
  const page = clean(data.page, 300) || request.headers.get("Referer") || "";
  await env.DB.prepare(
    `INSERT INTO leads (id, created_at, form, page, name, phone, email, fields, consent, consent_text, ip_hash)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
  ).bind(
    crypto.randomUUID(), new Date().toISOString(), form, page.slice(0, 300),
    name, phone, email, JSON.stringify(extra), clean(data.consent_text, 500), ipHash
  ).run();

  return done(wantsJson, env, cors);
}

function done(wantsJson, env, cors) {
  if (wantsJson) return json({ ok: true }, 201, cors);
  return new Response(null, { status: 303, headers: { Location: env.THANKS_URL || "/", ...cors } });
}

async function readBody(request) {
  const type = request.headers.get("Content-Type") || "";
  const raw = await request.text();
  if (raw.length > LIMITS.bodyBytes) throw new Error("too_large");
  if (type.includes("application/json")) {
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error("bad_json");
    return obj;
  }
  // form-urlencoded או multipart
  let fd;
  if (type.includes("multipart/form-data")) {
    fd = await new Response(raw, { headers: { "Content-Type": type } }).formData();
  } else {
    fd = new URLSearchParams(raw);
  }
  const out = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v !== "string") continue; // קבצים לא נתמכים
    if (k in out) out[k] = [].concat(out[k], v);
    else out[k] = v;
  }
  return out;
}

async function verifyTurnstile(secret, token, request) {
  if (!token) return false;
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const out = await res.json().catch(() => ({}));
  return out.success === true;
}

/* ---------------- ניהול ---------------- */

async function adminRoute(request, env, url, path, admin) {
  const m = request.method;

  if (path === "/admin" && m === "GET") return asset(ADMIN_HTML, "text/html; charset=utf-8", env);
  if (path === "/admin/app.css" && m === "GET") return asset(ADMIN_CSS, "text/css; charset=utf-8");
  if (path === "/admin/app.js" && m === "GET") return asset(ADMIN_JS, "text/javascript; charset=utf-8");
  if (path === "/admin/content.js" && m === "GET") return asset(CONTENT_JS, "text/javascript; charset=utf-8");

  // כל פעולה שמשנה משהו חייבת להגיע מהמסך עצמו
  if (m !== "GET" && !sameOrigin(request, url)) return json({ ok: false, error: "bad_origin" }, 403);

  if (path === "/api/admin/me" && m === "GET") return json({ email: admin.email }, 200, noStore());

  if (path === "/api/admin/leads" && m === "GET") {
    const { where, binds } = filters(url);
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10) || 1);
    const size = 50;
    const total = await env.DB.prepare(`SELECT COUNT(*) AS n FROM leads ${where}`).bind(...binds).first();
    const rows = await env.DB.prepare(
      `SELECT id, created_at, form, page, name, phone, email, fields, consent_text, status, notes, updated_at, updated_by
       FROM leads ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`
    ).bind(...binds, size, (page - 1) * size).all();
    const counts = await env.DB.prepare("SELECT status, COUNT(*) AS n FROM leads GROUP BY status").all();
    const forms = await env.DB.prepare("SELECT DISTINCT form FROM leads ORDER BY form").all();
    return json({
      total: total?.n || 0, page, size,
      leads: (rows.results || []).map(parseLead),
      counts: Object.fromEntries((counts.results || []).map((r) => [r.status, r.n])),
      forms: (forms.results || []).map((r) => r.form),
    }, 200, noStore());
  }

  if (path === "/api/admin/leads.csv" && m === "GET") {
    const { where, binds } = filters(url);
    const rows = await env.DB.prepare(
      `SELECT * FROM leads ${where} ORDER BY created_at DESC LIMIT 10000`
    ).bind(...binds).all();
    return csvResponse((rows.results || []).map(parseLead));
  }

  if (path.startsWith("/api/admin/content/") || path === "/api/admin/upload" || path === "/api/admin/file" || path === "/api/admin/pages") {
    const res = await contentRoute(request, env, url, path, admin, json);
    if (res) return res;
  }

  const one = path.match(/^\/api\/admin\/leads\/([0-9a-f-]{36})$/);
  if (one) {
    const id = one[1];
    if (m === "PATCH") {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== "object") return json({ ok: false, error: "bad_body" }, 400);
      const sets = [];
      const binds = [];
      if ("status" in body) {
        if (!STATUSES.includes(body.status)) return json({ ok: false, error: "bad_status" }, 422);
        sets.push("status = ?"); binds.push(body.status);
      }
      if ("notes" in body) {
        sets.push("notes = ?"); binds.push(clean(body.notes, 5_000, true));
      }
      if (!sets.length) return json({ ok: false, error: "nothing_to_update" }, 400);
      sets.push("updated_at = ?", "updated_by = ?");
      binds.push(new Date().toISOString(), admin.email);
      const res = await env.DB.prepare(`UPDATE leads SET ${sets.join(", ")} WHERE id = ?`).bind(...binds, id).run();
      if (!res.meta?.changes) return json({ ok: false, error: "not_found" }, 404);
      const row = await env.DB.prepare("SELECT * FROM leads WHERE id = ?").bind(id).first();
      return json({ ok: true, lead: parseLead(row) }, 200, noStore());
    }
    if (m === "DELETE") {
      const res = await env.DB.prepare("DELETE FROM leads WHERE id = ?").bind(id).run();
      if (!res.meta?.changes) return json({ ok: false, error: "not_found" }, 404);
      console.log(`lead ${id} deleted by ${admin.email}`);
      return json({ ok: true }, 200, noStore());
    }
  }

  return json({ ok: false, error: "not_found" }, 404);
}

function filters(url) {
  const where = [];
  const binds = [];
  const status = url.searchParams.get("status");
  if (status && STATUSES.includes(status)) { where.push("status = ?"); binds.push(status); }
  const form = url.searchParams.get("form");
  if (form) { where.push("form = ?"); binds.push(form.slice(0, 40)); }
  const from = url.searchParams.get("from");
  if (from && /^\d{4}-\d{2}-\d{2}$/.test(from)) { where.push("created_at >= ?"); binds.push(`${from}T00:00:00`); }
  const to = url.searchParams.get("to");
  if (to && /^\d{4}-\d{2}-\d{2}$/.test(to)) { where.push("created_at <= ?"); binds.push(`${to}T23:59:59.999Z`); }
  const q = (url.searchParams.get("q") || "").trim().slice(0, 100);
  if (q) {
    const like = `%${q.replace(/[\\%_]/g, (c) => "\\" + c)}%`;
    where.push("(name LIKE ? ESCAPE '\\' OR phone LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\' OR fields LIKE ? ESCAPE '\\' OR notes LIKE ? ESCAPE '\\')");
    binds.push(like, like, like, like, like);
  }
  return { where: where.length ? `WHERE ${where.join(" AND ")}` : "", binds };
}

function parseLead(row) {
  if (!row) return row;
  let fields = {};
  try { fields = JSON.parse(row.fields || "{}"); } catch { /* שדה פגום */ }
  const { ip_hash, consent, ...rest } = row;
  return { ...rest, fields };
}

const STATUS_HE = { new: "חדש", in_progress: "בטיפול", done: "טופל", not_relevant: "לא רלוונטי" };

function csvResponse(leads) {
  const extraKeys = [...new Set(leads.flatMap((l) => Object.keys(l.fields || {})))];
  const head = ["תאריך", "טופס", "שם", "טלפון", "מייל", ...extraKeys, "סטטוס", "הערות", "נוסח ההסכמה", "עודכן ע\"י"];
  const lines = [head];
  for (const l of leads) {
    lines.push([
      new Date(l.created_at).toLocaleString("he-IL", { timeZone: "Asia/Jerusalem" }),
      l.form, l.name, l.phone, l.email,
      ...extraKeys.map((k) => [].concat(l.fields?.[k] ?? "").join(", ")),
      STATUS_HE[l.status] || l.status, l.notes, l.consent_text, l.updated_by || "",
    ]);
  }
  const body = "﻿" + lines.map((r) => r.map(csvCell).join(",")).join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${date}.csv"`,
      ...noStore(),
    },
  });
}

function csvCell(v) {
  let s = v == null ? "" : String(v);
  // מניעת הזרקת נוסחאות באקסל
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/* ---------------- עזרים ---------------- */

function str(v) {
  return typeof v === "string" ? v : Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v);
}
function clean(v, max, keepNewlines = true) {
  let s = str(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  if (!keepNewlines) s = s.replace(/[\r\n]+/g, " ");
  return s.slice(0, max);
}
function truthy(v) {
  return v === true || ["on", "true", "1", "yes", "כן"].includes(str(v).toLowerCase());
}
async function sha256(s) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function allowedOrigin(origin, env) {
  return (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean).includes(origin);
}
function corsHeaders(origin, env) {
  if (!origin || !allowedOrigin(origin, env)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
function preflight(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin || !allowedOrigin(origin, env)) return text("Forbidden", 403);
  return new Response(null, { status: 204, headers: corsHeaders(origin, env) });
}
function sameOrigin(request, url) {
  const origin = request.headers.get("Origin");
  if (origin) return origin === url.origin;
  const site = request.headers.get("Sec-Fetch-Site");
  return !site || site === "same-origin";
}
function noStore() {
  return { "Cache-Control": "no-store" };
}
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
};
function asset(body, type, env = {}) {
  // תמונות קיימות מוצגות מהאתר עצמו (הפניה מ-/api/admin/file)
  let site = "";
  try { site = env.SITE_URL ? " " + new URL(env.SITE_URL).origin : ""; } catch { /* כתובת לא תקינה */ }
  return new Response(body, {
    headers: {
      "Content-Type": type,
      "Content-Security-Policy":
        `default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data: blob:${site}; frame-src ${site.trim() || "'none'"}; font-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`,
      ...SECURITY_HEADERS,
      ...noStore(),
    },
  });
}
function json(obj, status = 200, headers = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...SECURITY_HEADERS, ...headers },
  });
}
function text(s, status = 200) {
  return new Response(s, { status, headers: { "Content-Type": "text/plain; charset=utf-8", ...SECURITY_HEADERS } });
}
