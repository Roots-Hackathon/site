# מערכת הלידים - קבוצת שורשים

מקבלת את הפניות מטופס ההתנדבות באתר, שומרת אותן ב-Cloudflare D1, ומציגה אותן לעמותה במסך ניהול מוגן.
האפיון המלא: [`docs/ADMIN-SPEC.md`](../docs/ADMIN-SPEC.md).

> התיקייה הזו **לא** חלק מהאתר ב-Vercel. היא עולה ל-Cloudflare בנפרד. אף צוות לא צריך לגעת בה.

## לצוות 3: איך הטופס שולח פנייה

הטופס שולח `POST` לכתובת ה-Worker: `https://<כתובת-ה-Worker>/api/leads` (הכתובת הסופית תתקבל בשלב החיבור לחשבון).

| שדה | חובה | הערות |
|-----|------|-------|
| `name` | כן | שם מלא |
| `phone` | טלפון **או** מייל | |
| `email` | טלפון **או** מייל | |
| `consent` | כן | תיבת ההסכמה (`on` / `true`). בלי זה הפנייה נדחית |
| `consent_text` | מומלץ | הנוסח של תיבת ההסכמה, לתיעוד |
| `form` | לא | ברירת מחדל `volunteer` |
| `website` | - | שדה מלכודת לבוטים: מוסתר, ריק תמיד |
| **כל שדה אחר** | - | נשמר כמו שהוא ומוצג במסך הלידים |

שתי דרכים לשלוח:
- **טופס HTML רגיל** (`<form method="post" action=".../api/leads">`): אחרי שליחה מועברים ל-`/thanks`.
- **fetch עם JSON** (`Content-Type: application/json`): מקבלים `{"ok":true}` עם קוד 201, ובשגיאה קוד 422 עם `fields` שמפרט מה חסר.
  אם השליחה נכשלת, להציג קישור לוואטסאפ של העמותה כדי שהפנייה לא תלך לאיבוד.

## פיתוח מקומי (בלי חשבון Cloudflare)

```bash
cd leads
npm install
cp .dev.vars.example .dev.vars      # מצב פיתוח: נכנסים למסך בלי Access
npm run db:local                    # יוצר את הטבלה במסד המקומי
npm run dev                         # http://127.0.0.1:8787/admin
```

## חיבור לחשבון של העמותה (בסוף)

1. `npx wrangler login` עם חשבון Cloudflare **של העמותה**.
2. `npx wrangler d1 create shorashim-leads`, ולהעתיק את ה-`database_id` ל-`wrangler.toml`.
3. `npm run db:remote`
4. סודות: `npx wrangler secret put IP_SALT` (מחרוזת אקראית ארוכה). אם מפעילים Turnstile, גם `TURNSTILE_SECRET`.
5. `npm run deploy`
6. **Cloudflare Access** (Zero Trust → Access → Applications): אפליקציה מסוג Self-hosted על הנתיבים `/admin*` ו-`/api/admin/*` של ה-Worker. מדיניות Allow לרשימת המיילים של העמותה, עם One-time PIN.
   להעתיק את ה-AUD ואת דומיין הצוות (`<team>.cloudflareaccess.com`) ל-`ACCESS_AUD` ול-`ACCESS_TEAM_DOMAIN` ב-`wrangler.toml`, ולפרסם שוב.
7. לעדכן את `ALLOWED_ORIGINS` ואת `THANKS_URL` אם האתר עובר לדומיין של העמותה.

**אבטחה:** `DEV_AUTH_EMAIL` לא מוגדר אף פעם בפרודקשן. בלי `ACCESS_AUD` ו-`ACCESS_TEAM_DOMAIN` מסך הניהול סגור לגמרי.

## מבנה

| קובץ | מה יש בו |
|------|----------|
| `src/index.js` | ניתוב, קבלת פניות, API של הניהול, ייצוא לאקסל |
| `src/auth.js` | בדיקת האסימון של Cloudflare Access |
| `src/admin/` | מסך הלידים (HTML, CSS ו-JS של הדפדפן) |
| `migrations/` | מבנה הטבלה ב-D1 |
