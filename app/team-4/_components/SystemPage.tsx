// התבנית המשותפת לעמודי המערכת: 404 ושגיאה. שייך לצוות 4 (צוות גלריה ותקשורת).
// כרטיס ירוק כמו ההירו בדף הבית: טקסט וכפתורים בצד אחד, ואיור של שובר ופרח בצד השני.
// פרטי הקשר (וואטסאפ, טלפון) מגיעים מ-content/site.json, שהעמותה מעדכנת בדף הניהול.
import type { ReactNode } from "react";
import Image from "next/image";
import "./system-pages.css";

export type SystemPageProps = {
  eyebrow: string; // התווית הקטנה מעל הכותרת, למשל "404"
  eyebrowNote: string; // הטקסט שליד התווית
  title: string;
  accent: string; // השורה השנייה של הכותרת, בירוק בהיר
  lead: ReactNode;
  actions: ReactNode;
  moreTitle: string;
  more: {
    href: string;
    label: string;
    icon?: "wa" | "phone";
    external?: boolean;
    editKey?: string;
  }[];
  art: "envelope" | "bouquet"; // 404 = מעטפה (הגעתם לכתובת לא נכונה), שגיאה = זר פרחים
  footnote?: ReactNode;
  // עריכה בפאנל הניהול (app/_shared/editable.ts). בלי זה העמוד מוצג כרגיל.
  edit?: (key: string) => Record<string, string>;
};

export function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

function Icon({ name }: { name: "wa" | "phone" }) {
  if (name === "wa") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M9 8.2c-.3 0-.8.1-1 .6-.3.6-.3 1.7.6 3 .9 1.4 2.3 2.7 4 3.2 1.2.4 2 .1 2.4-.5.2-.3.2-.7.1-.8l-1.6-.8c-.2-.1-.4 0-.5.1l-.6.7c-.8-.3-1.9-1.2-2.3-2l.6-.7c.1-.1.1-.3 0-.5l-.7-1.7c-.1-.3-.3-.4-.4-.4z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export default function SystemPage(p: SystemPageProps) {
  const e = (key: string) => p.edit?.(key) ?? {};
  return (
    <main className="sp">
      <section className="sp-card" aria-labelledby="sp-title">
        <div className="sp-text">
          <p className="sp-eyebrow">
            <b {...e("eyebrow")}>{p.eyebrow}</b>
            <span {...e("eyebrowNote")}>{p.eyebrowNote}</span>
          </p>
          <h1 id="sp-title">
            <span {...e("title")}>{p.title}</span>
            <em {...e("accent")}>{p.accent}</em>
          </h1>
          <p className="sp-lead" {...e("lead")}>
            {p.lead}
          </p>
          <div className="sp-actions">{p.actions}</div>

          <nav className="sp-more" aria-labelledby="sp-more-title">
            <h2 id="sp-more-title" {...e("moreTitle")}>
              {p.moreTitle}
            </h2>
            <ul>
              {p.more.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    {...(l.external
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                  >
                    {l.icon && <Icon name={l.icon} />}
                    {l.icon === "phone" ? (
                      <span dir="ltr">{l.label}</span>
                    ) : (
                      <span {...(l.editKey ? e(l.editKey) : {})}>
                        {l.label}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {p.footnote}
        </div>

        <div className="sp-art" aria-hidden="true">
          {p.art === "envelope" ? (
            <>
              <span className="sp-num">404</span>
              <Image
                className="sp-daisy"
                src="/team-4/system/cut-daisy.webp"
                alt=""
                width={304}
                height={468}
              />
              <Image
                className="sp-env"
                src="/team-4/system/cut-envelope.webp"
                alt=""
                width={760}
                height={507}
                priority
              />
              <Image
                className="sp-leaf"
                src="/team-4/system/cut-leaf.webp"
                alt=""
                width={256}
                height={640}
              />
            </>
          ) : (
            <>
              <span className="sp-blob sp-blob--pink" />
              <span className="sp-blob sp-blob--sand" />
              <Image
                className="sp-bq"
                src="/team-4/system/cut-bouquet.webp"
                alt=""
                width={700}
                height={1050}
                priority
              />
              <Image
                className="sp-tulip"
                src="/team-4/system/cut-tulip-pink.webp"
                alt=""
                width={252}
                height={740}
              />
            </>
          )}
        </div>
      </section>
    </main>
  );
}
