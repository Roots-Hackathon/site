// התפריט המשותף לכל האתר. שייך לצוות שאחראי על "המשותף" לפי TEAMS.md.
import Link from "next/link";
import { sections, siteName } from "./sections";

export default function Nav() {
  return (
    <header className="border-b border-foreground/10">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-lg font-bold">
          {siteName}
        </Link>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {sections.map((s) => (
            <li key={s.team}>
              <Link href={s.href} className="hover:underline">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
