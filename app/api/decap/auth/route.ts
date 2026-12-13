// התחברות לדף הניהול (/admin) דרך גיטהב - שלב 1: שולח את המשתמש לאשר בגיטהב.
// צריך במשתני הסביבה של וורסל: GITHUB_OAUTH_CLIENT_ID ו-GITHUB_OAUTH_CLIENT_SECRET (מ-GitHub OAuth App).
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return new NextResponse("ההתחברות לדף הניהול עוד לא הוגדרה (חסר GITHUB_OAUTH_CLIENT_ID בוורסל).", {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  const state = crypto.randomUUID();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  // הריפו ציבורי, אז מספיקה הרשאה לריפו ציבורי (ולא לכל הריפואים הפרטיים של המשתמש).
  url.searchParams.set("scope", "public_repo,read:user");
  url.searchParams.set("state", state);
  url.searchParams.set("redirect_uri", `${req.nextUrl.origin}/api/decap/callback`);
  const res = NextResponse.redirect(url);
  res.cookies.set("decap_state", state, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 600, path: "/" });
  return res;
}
