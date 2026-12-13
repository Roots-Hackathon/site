// פיתוח מקומי: מעתיק את קבצי התוכן מהריפו לטבלת files ב-D1 המקומי.
// הרצה: npm run db:seed
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";

const pages = readdirSync(new URL("../../content/pages/", import.meta.url)).filter((f) => f.endsWith(".json"));
const files = ["content/people.json", "content/gallery.json", "content/site.json", ...pages.map((f) => `content/pages/${f}`)];
const q = (s) => "'" + s.replace(/'/g, "''") + "'";
const lines = ["DELETE FROM files;"];
for (const f of files) {
  const b64 = readFileSync(new URL(`../../${f}`, import.meta.url)).toString("base64");
  const sha = createHash("sha1").update(b64).digest("hex");
  lines.push(`INSERT INTO files (path, content, sha) VALUES (${q(f)}, ${q(b64)}, ${q(sha)});`);
}
mkdirSync(new URL("../.wrangler/", import.meta.url), { recursive: true });
writeFileSync(new URL("../.wrangler/seed.sql", import.meta.url), lines.join("\n") + "\n");
console.log(`seed: ${files.length} files`);
