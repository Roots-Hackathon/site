// הפוטר המשותף לכל העמודים הפנימיים. שייך לצוות שאחראי על "המשותף" לפי TEAMS.md.
// בדף הבית הוא מוסתר, כי לדף הבית יש פוטר משלו (app/_home).
import Link from "next/link";
import { sections } from "./sections";

const legal = [
  { title: "תקנון", href: "/terms" },
  { title: "מדיניות פרטיות", href: "/privacy" },
  { title: "הצהרת נגישות", href: "/accessibility" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-foreground/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10">
        <nav aria-label="עמודי האתר">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/" className="hover:underline">
                דף הבית
              </Link>
            </li>
            {sections.map((s) => (
              <li key={s.team}>
                <Link href={s.href} className="hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm opacity-70">
          <p>כל הזכויות שמורות לקבוצת שורשים · ע&quot;ר 580463321</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
