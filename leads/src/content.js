// עריכת התוכן של האתר: חברי העמותה, גלריה ופרטי העמותה.
// הקבצים יושבים בריפו (content/*.json) והאתר קורא אותם דרך app/_shared/content.ts.
import { getStore, ConflictError, NotFoundError, textToB64, b64ToBytes } from "./storage.js";

const FILES = {
  people: { path: "content/people.json", label: "חברי העמותה" },
  gallery: { path: "content/gallery.json", label: "גלריה" },
  site: { path: "content/site.json", label: "פרטי העמותה" },
};

// עמודים שהטקסטים שלהם נערכים בפאנל, ישירות על העמוד. מוסיפים כאן עמוד אחרי שחיברו אותו באתר
// (content/pages/<slug>.json + app/_shared/editable.ts). preview: כתובת באתר שמציגה את העמוד.
const PAGES = {
  home: { label: "דף הבית", preview: "/" },
  about: { label: "אודות", preview: "/about" },
  donate: { label: "תרומה", preview: "/donate" },
  join: { label: "הצטרפות לחלוקה", preview: "/join" },
  thanks: { label: "עמוד תודה", preview: "/thanks" },
  volunteer: { label: "התנדבות ויצירת קשר", preview: "/volunteer" },
  gallery: { label: "גלריה", preview: "/gallery" },
  "404": { label: "עמוד 404 (עמוד לא נמצא)", preview: "/__preview-404" },
  error: { label: "עמוד שגיאה", preview: null },
};
function fileFor(name) {
  if (FILES[name]) return FILES[name];
  const m = name.match(/^pages\/([a-z0-9-]+)$/);
  if (m && PAGES[m[1]]) return { path: `content/pages/${m[1]}.json`, label: `טקסטים ב${PAGES[m[1]].label}` };
  return null;
}

const SITE_FIELDS = [
  "name", "tagline", "about_short", "phone", "email", "address",
  "whatsapp_group", "whatsapp_chat", "instagram", "facebook", "youtube", "linkedin",
  "registration", "copyright",
];
const URL_FIELDS = new Set(["whatsapp_group", "whatsapp_chat", "instagram", "facebook", "youtube", "linkedin"]);
// לוגו מתחלף: נתיב לתמונה שהועלתה מהפאנל (ריק = הלוגו המקורי של האתר)
const LOGO_FIELDS = ["logo_light", "logo_dark"];
const LOGO_RE = /^\/brand\/logo-[\w-]+\.(webp|png)$/;

const UPLOAD = {
  member: { dir: "public/team-1/members", url: "/team-1/members", prefix: "m" },
  gallery: { dir: "public/team-4", url: "/team-4", prefix: "g" },
  logo: { dir: "public/brand", url: "/brand", prefix: "logo", png: true }, // לוגו צריך רקע שקוף: WebP או PNG, לא JPEG
};
const MAX_IMAGE_BYTES = 1_500_000;
// תמונות שמותר להציג במסך הניהול (תצוגה מקדימה)
const VIEWABLE = /^\/(team-1\/members|team-4|home|uploads|brand)\/[\w.\-]+\.(webp|jpe?g|png|gif)$/i;

export async function contentRoute(request, env, url, path, admin, json) {
  const m = request.method;
  const store = getStore(env);

  // רשימת העמודים לעריכה
  if (path === "/api/admin/pages" && m === "GET") {
    const site = (env.SITE_URL || "").replace(/\/$/, "");
    return json(
      { site, pages: Object.entries(PAGES).map(([slug, p]) => ({ slug, label: p.label, preview: p.preview })) },
      200,
      { "Cache-Control": "no-store" },
    );
  }

  // קריאה
  const found = path.match(/^\/api\/admin\/content\/(people|gallery|site|pages\/[a-z0-9-]+)$/);
  if (found && !fileFor(found[1])) return json({ ok: false, error: "not_found" }, 404);
  const read = found;
  if (read && m === "GET") {
    try {
      const { text, sha } = await store.getText(fileFor(read[1]).path);
      return json({ data: JSON.parse(text), sha, store: store.kind }, 200, { "Cache-Control": "no-store" });
    } catch (e) {
      if (e instanceof NotFoundError) return json({ ok: false, error: "not_found" }, 404);
      throw e;
    }
  }

  // שמירה
  if (read && m === "PUT") {
    const name = read[1];
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || !body.data) return json({ ok: false, error: "bad_body" }, 400);

    let current;
    try {
      current = await store.getText(fileFor(name).path);
    } catch (e) {
      if (!(e instanceof NotFoundError)) throw e;
    }
    if (current && body.sha !== current.sha) return json({ ok: false, error: "conflict" }, 409);
    const prev = current ? JSON.parse(current.text) : {};

    const result = validate(name, body.data, prev);
    if (result.errors.length) return json({ ok: false, error: "invalid", errors: result.errors }, 422);

    try {
      const { sha } = await store.put(fileFor(name).path, textToB64(JSON.stringify(result.data, null, 2) + "\n"), {
        sha: current?.sha,
        message: `ניהול האתר: עדכון ${fileFor(name).label} (${admin.email})`,
        author: admin.email,
      });
      return json({ ok: true, sha, data: result.data });
    } catch (e) {
      if (e instanceof ConflictError) return json({ ok: false, error: "conflict" }, 409);
      throw e;
    }
  }

  // העלאת תמונה (הדפדפן כבר הקטין והמיר)
  if (path === "/api/admin/upload" && m === "POST") {
    const body = await request.json().catch(() => null);
    const target = UPLOAD[body?.kind];
    if (!target || typeof body.content !== "string") return json({ ok: false, error: "bad_body" }, 400);
    let bytes;
    try {
      bytes = b64ToBytes(body.content);
    } catch {
      return json({ ok: false, error: "bad_image" }, 400);
    }
    if (bytes.length > MAX_IMAGE_BYTES) return json({ ok: false, error: "too_large" }, 413);
    // הדפדפן ממיר ל-WebP, ו-JPEG כגיבוי (ספארי ישן). ללוגו PNG במקום JPEG, כדי לשמור על רקע שקוף
    const ext = isWebp(bytes) ? "webp" : target.png ? (isPng(bytes) ? "png" : null) : isJpeg(bytes) ? "jpg" : null;
    if (!ext) return json({ ok: false, error: "bad_image_type" }, 415);

    const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const file = `${target.prefix}-${stamp}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    await store.put(`${target.dir}/${file}`, body.content, {
      message: `ניהול האתר: העלאת תמונה ${file} (${admin.email})`,
      author: admin.email,
    });
    return json({ ok: true, path: `${target.url}/${file}` });
  }

  // תצוגה מקדימה של תמונה
  if (path === "/api/admin/file" && m === "GET") {
    const p = url.searchParams.get("path") || "";
    if (!VIEWABLE.test(p) || p.includes("..")) return json({ ok: false, error: "bad_path" }, 400);
    try {
      const bytes = await store.getBytes("public" + p);
      return new Response(bytes, {
        headers: { "Content-Type": mime(p), "Cache-Control": "private, max-age=300", "X-Content-Type-Options": "nosniff" },
      });
    } catch (e) {
      // תמונה שעוד לא בעותק המקומי: מהאתר עצמו
      if (e instanceof NotFoundError && env.SITE_URL) return Response.redirect(env.SITE_URL.replace(/\/$/, "") + p, 302);
      if (e instanceof NotFoundError) return json({ ok: false, error: "not_found" }, 404);
      throw e;
    }
  }

  return null;
}

/* ---------- בדיקת התוכן לפני שמירה ---------- */
function validate(name, data, prev) {
  const errors = [];
  const s = (v, max, label, required = false) => {
    const out = typeof v === "string" ? v.replace(/\r\n/g, "\n").trim() : "";
    if (required && !out) errors.push(`${label}: חובה`);
    if (out.length > max) errors.push(`${label}: עד ${max} תווים`);
    return out.slice(0, max);
  };
  const img = (v, prefix, label) => {
    const out = s(v, 200, label);
    if (out && (!out.startsWith(prefix) || !VIEWABLE.test(out))) errors.push(`${label}: נתיב תמונה לא תקין`);
    return out;
  };

  // שדות שהפאנל לא מכיר (צוות הוסיף לקובץ) נשמרים כמו שהם, רק ערכים פשוטים
  const extras = (p, known) => {
    const out = {};
    if (!p || typeof p !== "object") return out;
    for (const [k, v] of Object.entries(p).slice(0, 30)) {
      if (known.includes(k) || !/^[a-z][a-z0-9_]{0,39}$/i.test(k)) continue;
      if (typeof v === "string") out[k] = v.slice(0, 3000);
      else if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
      else if (typeof v === "boolean") out[k] = v;
    }
    return out;
  };

  // טקסטים של עמוד: משנים רק text של שדות שכבר קיימים בקובץ. השם (label) והמגבלה (max) נקבעים בקוד.
  if (name.startsWith("pages/")) {
    const fields = data?.fields;
    if (!fields || typeof fields !== "object") return { errors: ["חסרים שדות"], data: null };
    const out = { ...prev, fields: {} };
    for (const [key, f] of Object.entries(prev.fields || {})) {
      const max = Number.isInteger(f?.max) ? f.max : 600;
      const sent = fields[key]?.text;
      const text = typeof sent === "string" ? sent.replace(/\s+/g, " ").trim() : f.text;
      if (!text) errors.push(`${f.label}: חובה`);
      if (text.length > max) errors.push(`${f.label}: עד ${max} תווים`);
      out.fields[key] = { ...f, text: text.slice(0, max) };
    }
    return { errors, data: out };
  }

  if (name === "people") {
    const list = Array.isArray(data.people) ? data.people : null;
    if (!list) return { errors: ["רשימת חברי העמותה חסרה"], data: null };
    if (list.length > 100) errors.push("עד 100 חברי עמותה");
    const people = list.slice(0, 100).map((p, i) => {
      const n = `חבר/ה ${i + 1}`;
      const o = {
        ...extras(p, ["name", "role", "photo", "bio", "name_en", "bio_en"]),
        name: s(p?.name, 80, `${n}: שם`, true),
        role: s(p?.role, 80, `${n}: תפקיד`),
        photo: img(p?.photo, "/team-1/members/", `${n}: תמונה`),
        bio: s(p?.bio, 3000, `${n}: על עצמי`),
      };
      const en = s(p?.name_en, 80, `${n}: שם באנגלית`);
      const bioEn = s(p?.bio_en, 3000, `${n}: על עצמי באנגלית`);
      if (en) o.name_en = en;
      if (bioEn) o.bio_en = bioEn;
      return o;
    });
    // צלמים ושותפים לא נערכים כאן עדיין: נשמרים כמו שהם
    return { errors, data: { ...prev, people } };
  }

  if (name === "gallery") {
    const list = Array.isArray(data.photos) ? data.photos : null;
    if (!list) return { errors: ["רשימת התמונות חסרה"], data: null };
    if (list.length > 300) errors.push("עד 300 תמונות");
    const photos = list.slice(0, 300).map((p, i) => {
      const n = `תמונה ${i + 1}`;
      const o = {
        ...extras(p, ["image", "alt", "caption", "credit", "orientation", "width", "height"]),
        image: img(p?.image, "/team-4/", `${n}: קובץ`),
        alt: s(p?.alt, 300, `${n}: תיאור לנגישות`, true),
        caption: s(p?.caption, 60, `${n}: תגית`),
        credit: s(p?.credit, 80, `${n}: צלם`),
        orientation: p?.orientation === "portrait" ? "portrait" : "landscape",
      };
      if (!o.image) errors.push(`${n}: חסר קובץ`);
      const w = Number(p?.width), h = Number(p?.height);
      if (Number.isInteger(w) && Number.isInteger(h) && w > 0 && h > 0 && w <= 10000 && h <= 10000) {
        o.width = w;
        o.height = h;
      }
      return o;
    });
    return { errors, data: { ...prev, photos } };
  }

  if (name === "site") {
    const out = { ...prev };
    for (const k of SITE_FIELDS) {
      if (!(k in data)) continue;
      const v = s(data[k], k === "about_short" ? 400 : 200, k);
      if (v && URL_FIELDS.has(k) && !/^https:\/\/[^\s]+$/.test(v)) errors.push(`${k}: קישור חייב להתחיל ב-https://`);
      if (v && k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) errors.push("מייל: כתובת לא תקינה");
      out[k] = v;
    }
    for (const k of LOGO_FIELDS) {
      if (!(k in data)) continue;
      const v = typeof data[k] === "string" ? data[k].trim() : "";
      if (v && !LOGO_RE.test(v)) errors.push(`${k}: קובץ לוגו לא תקין`);
      else out[k] = v;
    }
    for (const k of ["name", "phone", "email"]) if (!out[k]) errors.push(`${k}: חובה`);
    return { errors, data: out };
  }

  return { errors: ["unknown"], data: null };
}

function isJpeg(b) {
  return b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
}
function isPng(b) {
  return b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
}
function isWebp(b) {
  return b.length > 12 &&
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && // RIFF
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50; // WEBP
}
function mime(p) {
  const ext = p.split(".").pop().toLowerCase();
  return { webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif" }[ext];
}
