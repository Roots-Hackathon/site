# מערכת הלידים - קבוצת שורשים

פאנל הניהול של האתר: מקבל את הפניות מטופס ההתנדבות ושומר אותן ב-Cloudflare D1, ומאפשר לעמותה לערוך את חברי העמותה, הגלריה ופרטי העמותה (נשמר כקומיט ב-`content/` בריפו). הכול במסך אחד מוגן.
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
npm run db:local                    # יוצר את הטבלאות במסד המקומי
npm run db:seed                     # מעתיק את content/*.json למסד המקומי, לעריכה בלי GitHub
npm run dev                         # http://127.0.0.1:8787/admin
```

במצב פיתוח, בלי `GITHUB_TOKEN`, שמירות של עריכת התוכן נכנסות למסד המקומי ולא לריפו. תמונות קיימות מוצגות מהאתר המקומי (`SITE_URL`, ברירת מחדל `http://localhost:3000`).

## חיבור לחשבון של העמותה (בסוף)

1. `npx wrangler login` עם חשבון Cloudflare **של העמותה**.
2. `npx wrangler d1 create shorashim-leads`, ולהעתיק את ה-`database_id` ל-`wrangler.toml`.
3. `npm run db:remote`
4. סודות: `npx wrangler secret put IP_SALT` (מחרוזת אקראית ארוכה). אם מפעילים Turnstile, גם `TURNSTILE_SECRET`.
   לעריכת התוכן: `npx wrangler secret put GITHUB_TOKEN`. יוצרים ב-GitHub Fine-grained token לריפו `Roots-Hackathon/site` בלבד, עם הרשאת **Contents: Read and write** ושום דבר אחר.
5. `npm run deploy`
6. **Cloudflare Access** (Zero Trust → Access → Applications): אפליקציה מסוג Self-hosted על הנתיבים `/admin*` ו-`/api/admin/*` של ה-Worker. מדיניות Allow לרשימת המיילים של העמותה, עם One-time PIN.
   להעתיק את ה-AUD ואת דומיין הצוות (`<team>.cloudflareaccess.com`) ל-`ACCESS_AUD` ול-`ACCESS_TEAM_DOMAIN` ב-`wrangler.toml`, ולפרסם שוב.
7. לעדכן את `ALLOWED_ORIGINS`, `THANKS_URL` ו-`SITE_URL` אם האתר עובר לדומיין של העמותה.

## העברה מחשבון אחד לחשבון אחר (למשל מוויקה לעמותה)
ב-Cloudflare אין העברה ישירה של Worker ומסד נתונים בין חשבונות. עושים כך:
1. `npx wrangler d1 export shorashim-leads --remote --output=leads-backup.sql` בחשבון הישן. **הקובץ מכיל פרטים אישיים: לא מכניסים אותו לריפו, ומוחקים אחרי הייבוא.**
2. מתחברים לחשבון החדש, ומבצעים את שלבים 2-6 למעלה.
3. `npx wrangler d1 execute shorashim-leads --remote --file=leads-backup.sql`
4. מעדכנים בטופס ההתנדבות את כתובת ה-Worker החדשה (לא צריך אם יש כתובת קבועה בדומיין של העמותה).
5. מוחקים את ה-Worker, המסד ואפליקציית ה-Access מהחשבון הישן.

**אבטחה:** `DEV_AUTH_EMAIL` לא מוגדר אף פעם בפרודקשן. בלי `ACCESS_AUD` ו-`ACCESS_TEAM_DOMAIN` מסך הניהול סגור לגמרי.

## מבנה

| קובץ | מה יש בו |
|------|----------|
| `src/index.js` | ניתוב, קבלת פניות, API של הניהול, ייצוא לאקסל |
| `src/auth.js` | בדיקת האסימון של Cloudflare Access |
| `src/content.js` | API של עריכת התוכן: קריאה, בדיקה ושמירה של `content/*.json`, והעלאת תמונות |
| `src/storage.js` | שמירה בריפו דרך GitHub API (או במסד המקומי בפיתוח) |
| `src/admin/` | מסך הניהול (HTML, CSS, ו-JS של הדפדפן: `app.client.js` ללידים, `content.client.js` לעריכת התוכן) |
| `migrations/` | מבנה הטבלאות ב-D1 |
| `scripts/seed-dev.mjs` | הכנת המסד המקומי לעריכת תוכן בפיתוח |
