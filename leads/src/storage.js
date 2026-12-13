// איפה נשמרים קבצי התוכן והתמונות של האתר.
// - באתר החי: ישירות בריפו ב-GitHub (כל שמירה = קומיט, ו-Vercel מפרסם מחדש תוך 1-2 דקות).
// - בפיתוח מקומי (בלי GITHUB_TOKEN): טבלת files ב-D1 המקומי, כדי לבדוק בלי לגעת בריפו.

export function getStore(env) {
  if (env.GITHUB_TOKEN) return githubStore(env);
  // בלי מפתח GitHub שומרים ל-D1 רק בפיתוח מקומי. באתר החי זו שגיאה, כדי ששינויים לא "ייעלמו".
  if (env.DEV_AUTH_EMAIL) return devStore(env);
  throw new Error("GITHUB_TOKEN is not configured");
}

export class ConflictError extends Error {}
export class NotFoundError extends Error {}

/* ---------- GitHub ---------- */
function githubStore(env) {
  const repo = env.GITHUB_REPO;
  const branch = env.GITHUB_BRANCH || "main";
  const base = `https://api.github.com/repos/${repo}/contents/`;
  const headers = {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "shorashim-admin",
  };
  const url = (path) => base + path.split("/").map(encodeURIComponent).join("/");

  return {
    kind: "github",

    async getText(path) {
      const res = await fetch(`${url(path)}?ref=${encodeURIComponent(branch)}`, { headers });
      if (res.status === 404) throw new NotFoundError(path);
      if (!res.ok) throw new Error(`github_get_${res.status}`);
      const j = await res.json();
      return { text: b64ToText(j.content || ""), sha: j.sha };
    },

    async getBytes(path) {
      const res = await fetch(`${url(path)}?ref=${encodeURIComponent(branch)}`, {
        headers: { ...headers, Accept: "application/vnd.github.raw" },
      });
      if (res.status === 404) throw new NotFoundError(path);
      if (!res.ok) throw new Error(`github_raw_${res.status}`);
      return new Uint8Array(await res.arrayBuffer());
    },

    async put(path, base64, { sha, message, author }) {
      const body = { message, content: base64, branch };
      if (sha) body.sha = sha;
      if (author) body.author = { name: author, email: author };
      const res = await fetch(url(path), { method: "PUT", headers, body: JSON.stringify(body) });
      if (res.status === 409 || res.status === 422) throw new ConflictError(path);
      if (!res.ok) throw new Error(`github_put_${res.status}`);
      const j = await res.json();
      return { sha: j.content?.sha };
    },
  };
}

/* ---------- פיתוח מקומי: D1 ---------- */
function devStore(env) {
  return {
    kind: "dev",

    async getText(path) {
      const row = await env.DB.prepare("SELECT content, sha FROM files WHERE path = ?").bind(path).first();
      if (!row) throw new NotFoundError(path);
      return { text: b64ToText(row.content), sha: row.sha };
    },

    async getBytes(path) {
      const row = await env.DB.prepare("SELECT content FROM files WHERE path = ?").bind(path).first();
      if (!row) throw new NotFoundError(path);
      return b64ToBytes(row.content);
    },

    async put(path, base64, { sha }) {
      const row = await env.DB.prepare("SELECT sha FROM files WHERE path = ?").bind(path).first();
      if (row && row.sha !== sha) throw new ConflictError(path);
      if (!row && sha) throw new ConflictError(path);
      const next = await sha1(base64);
      await env.DB.prepare(
        "INSERT INTO files (path, content, sha) VALUES (?, ?, ?) ON CONFLICT(path) DO UPDATE SET content = excluded.content, sha = excluded.sha"
      ).bind(path, base64, next).run();
      return { sha: next };
    },
  };
}

/* ---------- עזרים ---------- */
export function textToB64(s) {
  return bytesToB64(new TextEncoder().encode(s));
}
export function bytesToB64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
export function b64ToBytes(b64) {
  const bin = atob(b64.replace(/\s/g, ""));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
function b64ToText(b64) {
  return new TextDecoder().decode(b64ToBytes(b64));
}
async function sha1(s) {
  const buf = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
