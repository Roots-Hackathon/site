// דף הבית. אם צוות לוקח את דף הבית (לפי TEAMS.md), הדף הזה שלו והוא מחליף אותו לגמרי.
// אם אף צוות לא לוקח אותו, הדף נשאר כך: כניסה פשוטה לארבעת החלקים.
import Link from "next/link";
import { sections, siteName } from "./_shared/sections";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-bold">{siteName}</h1>
      <p className="mt-4 text-lg opacity-70">אתר אחד, ארבעה צוותים. כל צוות בונה חלק.</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {sections.map((s) => (
          <li key={s.team}>
            <Link
              href={s.href}
              className="block rounded-xl border border-foreground/15 p-6 hover:border-foreground/40"
            >
              <span className="text-xl font-semibold">{s.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
