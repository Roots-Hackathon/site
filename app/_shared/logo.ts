// לוגו שהעמותה העלתה מהפאנל (פרטי העמותה): מחליף את הלוגו המובנה בהדר ובפוטר.
// בלי קובץ (השדות ריקים ב-content/site.json), ההדר והפוטר נשארים בדיוק כמו ב-chrome.ts.
// logo_light: על רקע בהיר (ההדר). logo_dark: על רקע כהה (הפוטר, וההדר מעל אזור כהה).
import { site } from "./content";

const LOGO_RE = /^\/brand\/logo-[\w-]+\.(webp|png)$/; // אותו כלל כמו בשרת של הפאנל
const ok = (p: unknown) => (typeof p === "string" && LOGO_RE.test(p) ? p : "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const s = site as typeof site & { logo_light?: string; logo_dark?: string };
const light = ok(s.logo_light) || ok(s.logo_dark);
const dark = ok(s.logo_dark) || light;

export const hasCustomLogo = Boolean(light);

export const logoCss = hasCustomLogo
  ? `html.shr-on .logo .logo-img{display:block;width:auto;height:46px;max-width:190px;object-fit:contain;object-position:center}
html.shr-on .hdr .logo .logo-img{height:42px}
html.shr-on .ftr .logo .logo-img{height:56px;max-width:220px}
html.shr-on .logo .logo-img.on-dark,html.shr-on .hdr.hdr-dark .logo .logo-img.on-light{display:none}
html.shr-on .hdr.hdr-dark .logo .logo-img.on-dark{display:block}
@media (max-width:720px){html.shr-on .hdr .logo .logo-img{height:36px;max-width:150px}}`
  : "";

// מחליף את מה שבתוך <a class="logo"> (הסימן והשם), ומשאיר את הקישור ואת ה-aria-label
export function withLogo(html: string, place: "header" | "footer"): string {
  if (!hasCustomLogo) return html;
  const img = (src: string, cls: string) => `<img class="logo-img ${cls}" src="${esc(src)}" alt="" decoding="async">`;
  const inner = place === "footer" ? img(dark, "on-light") : img(light, "on-light") + img(dark, "on-dark");
  return html.replace(/(<a class="logo"[^>]*>)[\s\S]*?(<\/a>)/, `$1${inner}$2`);
}
