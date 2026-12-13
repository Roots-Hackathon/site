// בדיקה שהטקסטים בעמודים המחוברים לפאנל באמת נערכים מהפאנל.
// מריצים מתיקיית האתר:  node leads/scripts/check-page-texts.mjs
//
// מה נבדק:
// 1. טקסט בעברית שנכתב בתוך הקוד של עמוד מחובר. תיקון כזה לא יופיע בפאנל, ולכן צריך להעביר אותו
//    לקובץ content/pages/<עמוד>.json (ולהציג עם t("key")).
// 2. שדה שהקוד משתמש בו ולא קיים בקובץ ה-JSON (יוצג ריק באתר).
// 3. שדה בקובץ ה-JSON שאף עמוד לא משתמש בו (העמותה תערוך אותו בפאנל, ושום דבר לא ישתנה באתר).
// יוצאת עם קוד 1 כשיש בעיה, כדי שאפשר יהיה לחבר אותה לבדיקה אוטומטית.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const rel = (p) => relative(ROOT, p).replace(/\\/g, "/");

// קבצים שלא בודקים: עמודים משפטיים ותפריט הנגישות (נערכים רק דרכנו), והתשתית של העורך עצמו
const SKIP = [
  /app\/team-2\/terms\//,
  /app\/team-3\/(accessibility|privacy)\//,
  /app\/team-3\/_components\/a11y\//,
  /app\/_shared\//,
  /app\/team-2\/_components\/links\.ts$/, // פרטי חשבון הבנק: נתונים קבועים, לא טקסט של עמוד
];

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "node_modules" ? [] : walk(p);
    return /\.(tsx?|jsx?)$/.test(name) ? [p] : [];
  });
}

// מוחקים הערות, כדי לא לספור טקסט בתוכן
function stripComments(src) {
  return src
    // כותרת ותיאור לגוגל (metadata) נשארים בקוד
    .replace(/export const metadata[\s\S]*?\n\};/g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/^export const (title|description|jsonLd|bodyScripts)\b.*$/gm, "")
    .replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1")
    .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, "");
}

const pagesDir = join(ROOT, "content/pages");
const pages = Object.fromEntries(
  readdirSync(pagesDir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => [f.replace(/\.json$/, ""), JSON.parse(readFileSync(join(pagesDir, f), "utf8"))]),
);

const files = ["app"].flatMap((d) => walk(join(ROOT, d))).filter((p) => !SKIP.some((re) => re.test(rel(p))));
const used = Object.fromEntries(Object.keys(pages).map((s) => [s, new Set()]));
const problems = [];

// עמוד מחובר = קובץ שמייבא קובץ מ-content/pages, או שמסמן data-edit="<עמוד>:...".
// קבצים אחרים באותה תיקייה (app/team-1, app/_home...) שייכים לאותם עמודים: הם מקבלים t ו-e מקובץ עזר.
const slugsIn = (raw) =>
  new Set([
    ...[...raw.matchAll(/content\/pages\/([a-z0-9-]+)\.json/g)].map((m) => m[1]),
    ...[...raw.matchAll(/data-edit="([a-z0-9-]+):/g)].map((m) => m[1]),
    ...[...raw.matchAll(/pageText\(\s*["']([a-z0-9-]+)["']/g)].map((m) => m[1]),
  ]);
const area = (file) => rel(file).split("/").slice(0, 2).join("/");
const areaSlugs = {};
for (const file of files) {
  const s = slugsIn(readFileSync(file, "utf8"));
  if (s.size) areaSlugs[area(file)] = new Set([...(areaSlugs[area(file)] || []), ...s]);
}

for (const file of files) {
  const raw = readFileSync(file, "utf8");
  const own = slugsIn(raw);
  const slugs = own.size ? own : areaSlugs[area(file)] || new Set();
  if (!slugs.size) continue;

  const src = stripComments(raw);
  // שדות שהקוד משתמש בהם
  const keys = [
    ...src.matchAll(/\b(?:t|e|T|E|tx|text)\(\s*["'`]([A-Za-z0-9_]+)["'`]/g),
    ...src.matchAll(/data-edit="[a-z0-9-]+:([A-Za-z0-9_]+)"/g),
    ...src.matchAll(/editKey:\s*["']([A-Za-z0-9_]+)["']/g),
  ].map((m) => m[1]);
  // שמות שנבנים בקוד: k: "email" יחד עם t(`${w.k}_title`) → email_title
  const prefixes = [...src.matchAll(/\bk:\s*["']([A-Za-z0-9_]+)["']/g)].map((m) => m[1]);
  const suffixes = [...src.matchAll(/\b(?:t|e)\(\s*`\$\{[^}]+\}([A-Za-z0-9_]+)`/g)].map((m) => m[1]);
  // שם שדה שכתוב בקוד כמחרוזת (רשימה, או t(cond ? "a" : "b")), ותבניות עם מספר כמו `faq_${n}_q`
  const literals = [...src.matchAll(/["']([A-Za-z0-9_]+)["']/g)].map((m) => m[1]);
  const patterns = [...src.matchAll(/`([A-Za-z0-9_]*)\$\{[^}]+\}([A-Za-z0-9_]*)`/g)]
    .filter((m) => m[1])
    .map((m) => new RegExp(`^${m[1]}\\d+${m[2]}$`));
  const tails = [...src.matchAll(/`\$\{[^}]+\}([A-Za-z0-9_]+)`/g)].map((m) => m[1]); // `${k}_big`
  for (const sl of slugs) for (const k of Object.keys(pages[sl]?.fields || {})) {
    if (literals.includes(k) || patterns.some((re) => re.test(k))) used[sl].add(k);
    if (tails.some((tl) => k.endsWith(tl) && literals.includes(k.slice(0, -tl.length)))) used[sl].add(k);
  }
  for (const p of prefixes) for (const s of suffixes) {
    const k = p + s;
    const owner = [...slugs].find((sl) => pages[sl]?.fields?.[k]);
    if (owner) used[owner].add(k);
  }
  for (const k of keys) {
    // אותו שם שדה יכול להופיע בכמה עמודים של אותה תיקייה (hero_title בתרומה ובהצטרפות)
    const owners = [...slugs].filter((s) => pages[s]?.fields?.[k]);
    owners.forEach((o) => used[o].add(k));
    if (owners.length) continue;
    if (slugs.size) problems.push(`${rel(file)}: השדה "${k}" לא קיים ב-${[...slugs].map((s) => `content/pages/${s}.json`).join(" / ")}`);
  }

  // טקסט בעברית שנכתב בקוד
  src.split("\n").forEach((line, i) => {
    if (/^\s*(import|export\s+const\s+metadata|title:|description:)/.test(line)) return;
    for (const m of line.matchAll(/[֐-׿][֐-׿\s,.\-:!?"'׳״0-9()]{2,}/g)) {
      if (line[m.index - 1] === "{") continue; // סימון להחלפה, כמו "{שדה}"
      problems.push(`${rel(file)}:${i + 1}: טקסט בתוך הקוד: "${m[0].trim().slice(0, 60)}"`);
    }
  });
}

for (const [slug, page] of Object.entries(pages)) {
  for (const key of Object.keys(page.fields || {})) {
    if (!used[slug].has(key)) problems.push(`content/pages/${slug}.json: השדה "${key}" לא מוצג באף עמוד`);
  }
  for (const [key, f] of Object.entries(page.fields || {})) {
    if (!f.label || typeof f.text !== "string") problems.push(`content/pages/${slug}.json: לשדה "${key}" חסר label או text`);
    if (f.max && f.text.length > f.max) problems.push(`content/pages/${slug}.json: "${key}" ארוך מ-max (${f.text.length}/${f.max})`);
  }
}

if (problems.length) {
  console.log(`נמצאו ${problems.length} דברים לבדוק:\n` + problems.map((p) => "- " + p).join("\n"));
  process.exit(1);
}
console.log(`הכול מסונכרן: ${Object.keys(pages).length} עמודים, ${Object.values(pages).reduce((n, p) => n + Object.keys(p.fields).length, 0)} טקסטים.`);
