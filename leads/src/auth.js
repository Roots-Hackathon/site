// בדיקת התחברות למסך הלידים.
// Cloudflare Access עומד לפני ה-Worker ומעביר אסימון חתום בכותרת Cf-Access-Jwt-Assertion.
// לא סומכים רק על השכבה שלפנינו: בודקים כאן את החתימה, את ה-AUD, את המנפיק ואת התוקף.

let jwksCache = { at: 0, keys: [] };

export async function requireAdmin(request, env) {
  // פיתוח מקומי בלבד: DEV_AUTH_EMAIL מוגדר רק ב-.dev.vars, ורק כשהבקשה מגיעה מ-localhost
  if (env.DEV_AUTH_EMAIL) {
    const host = new URL(request.url).hostname;
    if (host === "localhost" || host === "127.0.0.1") return { email: env.DEV_AUTH_EMAIL };
    return null;
  }

  if (!env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return null; // לא הוגדר = סגור

  const token = request.headers.get("Cf-Access-Jwt-Assertion") || cookie(request, "CF_Authorization");
  if (!token) return null;

  try {
    const payload = await verifyJwt(token, env);
    return payload?.email ? { email: String(payload.email).toLowerCase() } : null;
  } catch {
    return null;
  }
}

async function verifyJwt(token, env) {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("bad_token");
  const header = JSON.parse(b64urlText(parts[0]));
  const payload = JSON.parse(b64urlText(parts[1]));
  if (header.alg !== "RS256") throw new Error("bad_alg");

  const issuer = `https://${env.ACCESS_TEAM_DOMAIN.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  const now = Math.floor(Date.now() / 1000);
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!aud.includes(env.ACCESS_AUD)) throw new Error("bad_aud");
  if (payload.iss !== issuer) throw new Error("bad_iss");
  if (typeof payload.exp !== "number" || payload.exp < now) throw new Error("expired");
  if (typeof payload.nbf === "number" && payload.nbf > now + 60) throw new Error("not_yet");

  const key = await findKey(issuer, header.kid);
  const ok = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    key,
    b64urlBytes(parts[2]),
    new TextEncoder().encode(`${parts[0]}.${parts[1]}`)
  );
  if (!ok) throw new Error("bad_signature");
  return payload;
}

async function findKey(issuer, kid) {
  if (Date.now() - jwksCache.at > 60 * 60 * 1000 || !jwksCache.keys.some((k) => k.kid === kid)) {
    const res = await fetch(`${issuer}/cdn-cgi/access/certs`);
    if (!res.ok) throw new Error("jwks_fetch_failed");
    const { keys } = await res.json();
    jwksCache = { at: Date.now(), keys: keys || [] };
  }
  const jwk = jwksCache.keys.find((k) => k.kid === kid);
  if (!jwk) throw new Error("unknown_kid");
  return crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
}

function cookie(request, name) {
  const all = request.headers.get("Cookie") || "";
  const m = all.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? m[1] : null;
}
function b64urlBytes(s) {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}
function b64urlText(s) {
  return new TextDecoder().decode(b64urlBytes(s));
}
