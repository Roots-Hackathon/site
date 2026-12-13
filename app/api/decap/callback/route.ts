// התחברות לדף הניהול (/admin) דרך גיטהב - שלב 2: גיטהב מחזיר קוד, מחליפים אותו בטוקן ומעבירים לדף הניהול.
import { NextRequest, NextResponse } from "next/server";

// אבטחה: הטוקן נשלח רק לחלון של דף הניהול באותו אתר (origin), אף פעם לא לאתר אחר שפתח את החלון.
const page = (origin: string, status: "success" | "error", content: object) => {
  const msg = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><body><p>מתחברים...</p><script>
(function () {
  var msg = ${JSON.stringify(msg).replace(/</g, "\\u003c")};
  var origin = ${JSON.stringify(origin)};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(msg, origin);
    window.removeEventListener("message", receive);
  }
  window.addEventListener("message", receive, false);
  window.opener && window.opener.postMessage("authorizing:github", origin);
})();
</script></body></html>`;
  return new NextResponse(html, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer" },
  });
};

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const saved = req.cookies.get("decap_state")?.value;
  if (!code || !state || state !== saved) return page(origin, "error", { message: "ההתחברות נכשלה, נסו שוב" });

  const r = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_OAUTH_CLIENT_ID,
      client_secret: process.env.GITHUB_OAUTH_CLIENT_SECRET,
      code,
      redirect_uri: `${req.nextUrl.origin}/api/decap/callback`,
    }),
  });
  const data = (await r.json()) as { access_token?: string; error_description?: string };
  if (!data.access_token) return page(origin, "error", { message: data.error_description || "ההתחברות נכשלה" });
  return page(origin, "success", { token: data.access_token, provider: "github" });
}
