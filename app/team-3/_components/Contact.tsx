// יצירת קשר. נבנה בתיאום: האחראית על יצירת הקשר באתר.
// כל הפרטים (מייל, טלפון, וואטסאפ, רשתות) מגיעים מ-content/site.json, שהעמותה עורכת בדף הניהול.
// הצבעים והפונטים (--night, --pink, --f-text...) מגיעים מהעיצוב המשותף ב-app/_shared/chrome.ts.
// הטקסטים בעמוד: content/pages/volunteer.json. העמותה עורכת אותם בפאנל הניהול (עמודים). לא כותבים טקסט כאן בקוד.

import Image from "next/image";
import { site } from "@/app/_shared/content";
import { pageText } from "@/app/_shared/editable";
import EditBridge from "@/app/_shared/EditBridge";
import data from "@/content/pages/volunteer.json";
import VolunteerForm from "./VolunteerForm";

const { t, e } = pageText("volunteer", data);

// הצורות של השפה העיצובית: הסימן של הלוגו כמסכה על צבע, כמו בדף הבית
const styles = `
.contact-page{font-family:var(--f-text);font-size:1.1875rem;line-height:1.65}
:root .contact-page :is(h1,h2,h3){font-family:var(--f-display);font-weight:700;line-height:1.1;text-wrap:balance}
.c-mark{position:absolute;aspect-ratio:752/700;pointer-events:none;
  -webkit-mask:url("/team-3/mark.png") center/100% 100% no-repeat;mask:url("/team-3/mark.png") center/100% 100% no-repeat;
  animation:c-float 9s ease-in-out infinite alternate}
.c-mark.m1{background:var(--pink);width:30%;inset-block-start:-9%;inset-inline-end:-7%;rotate:-34deg;z-index:2}
.c-mark.m2{background:var(--sand);width:22%;inset-block-end:-10%;inset-inline-start:-6%;rotate:20deg;z-index:2;animation-delay:-3s}
.c-mark.m3{background:var(--mint);width:13%;inset-block-end:14%;inset-inline-end:7%;rotate:62deg;z-index:0;animation-delay:-6s}
/* התמונה בתוך הסימן של הלוגו (שוכב, כמו בהירו של דף הבית), גדולה כמו העמודה של הטקסט */
.c-photo{aspect-ratio:1.32}
.c-photo-mk{position:absolute;left:12.12%;top:-6.85%;width:75.76%;aspect-ratio:752/856;rotate:90deg;overflow:hidden;
  -webkit-mask:url("/home/mark-square.png") center/100% 100% no-repeat;mask:url("/home/mark-square.png") center/100% 100% no-repeat}
.c-photo-mk img{position:absolute;max-width:none;width:113.8%;height:87.9%;left:50%;top:50%;translate:-50% -50%;rotate:-90deg;object-fit:cover;object-position:50% 60%}
@media (min-width:1024px){.c-photo-col{align-self:start;position:sticky;top:110px;margin-top:clamp(40px,6vw,96px)}}
.c-mark.m1{width:17%;inset-block-start:0;inset-inline-end:7%}
.c-mark.m2{width:15%;inset-block-end:2%;inset-inline-start:6%}
@keyframes c-float{to{translate:0 -8px}}
@media (prefers-reduced-motion:reduce){.c-mark{animation:none}}
`;

const phoneIntl = `+972${site.phone.replace(/\D/g, "").replace(/^0/, "")}`;

// k = תחילת שם השדה ב-volunteer.json (k_title, k_text, ובקישורים בלי פרטי קשר גם k_link)
type Way = { k: string; href: string; label?: string; ltr?: boolean; external?: boolean; icon: React.ReactNode };

const ways: Way[] = [
  {
    k: "email",
    href: `mailto:${site.email}`,
    label: site.email,
    ltr: true,
    icon: <path d="M4 6h16v12H4z M4 7l8 6 8-6" />,
  },
  {
    k: "phone",
    href: `tel:${phoneIntl}`,
    label: site.phone,
    ltr: true,
    icon: <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 6a2 2 0 0 1 2-2z" />,
  },
  {
    k: "whatsapp",
    href: site.whatsapp_chat,
    external: true,
    icon: <path d="M5 19l1.2-3.6A7.5 7.5 0 1 1 9 18.4z M9.5 9.5c0 3 2 5 5 5" />,
  },
  {
    k: "group",
    href: site.whatsapp_group,
    external: true,
    icon: <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M16 11a3 3 0 1 0 0-6 M3 19c0-3 2.5-5 5-5s5 2 5 5 M15 14c2.5 0 5 2 5 5" />,
  },
];

export default function Contact() {
  return (
    <main className="contact-page flex-1 bg-[var(--paper)] text-[var(--ink)]">
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <EditBridge />

      {/* פתיחה: טקסט ודרכי קשר מימין, תמונה עם הצורות משמאל */}
      <section aria-labelledby="h-contact" className="wrap grid items-center gap-12 overflow-x-clip pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          {/* רווחים בפסקאות כ-padding: העיצוב המשותף מאפס margin של p */}
          <p className="pb-5 font-semibold text-[var(--forest)]" {...e("eyebrow")}>
            {t("eyebrow")}
          </p>
          <h1 id="h-contact" className="text-[clamp(2.25rem,1.5rem+3.4vw,4.25rem)] text-[var(--night)]" {...e("title")}>
            {t("title")}
          </h1>
          <p className="max-w-[40ch] pt-6 text-[var(--ink-2)]" {...e("intro")}>
            {t("intro")}
          </p>

          <ul className="grid gap-4 pt-10 sm:grid-cols-2" role="list">
            {ways.map((w) => (
              <li key={w.k}>
                <a
                  href={w.href}
                  {...(w.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="group flex h-full flex-col gap-3 rounded-[22px] bg-[var(--stone)]/55 p-6 no-underline transition hover:bg-[var(--stone)]"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-[var(--night)] text-[var(--paper)] transition group-hover:bg-[var(--pink)]">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {w.icon}
                    </svg>
                  </span>
                  <span className="text-xl font-semibold text-[var(--night)]" {...e(`${w.k}_title`)}>
                    {t(`${w.k}_title`)}
                  </span>
                  <span className="text-base text-[var(--ink-2)]" {...e(`${w.k}_text`)}>
                    {t(`${w.k}_text`)}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-1 text-base font-semibold text-[var(--forest)]">
                    {w.ltr ? <span dir="ltr">{w.label}</span> : <span {...e(`${w.k}_link`)}>{t(`${w.k}_link`)}</span>}
                    <svg viewBox="0 0 24 24" className="size-4 transition group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 6l-6 6 6 6" />
                    </svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="c-photo-col relative mx-auto w-full px-4 py-6 lg:px-0">
          <span aria-hidden="true" className="c-mark m1" />
          <span aria-hidden="true" className="c-mark m2" />
          <span aria-hidden="true" className="c-mark m3" />
          <figure className="c-photo relative z-[1] m-0">
            <span className="c-photo-mk">
              <Image
                src="/team-3/contact.webp"
                alt={t("hero_alt")}
                {...e("hero_alt", "alt")}
                width={1600}
                height={1067}
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </span>
          </figure>
        </div>
      </section>

      {/* הטופס מדף הבית: "נשמח להכיר" (בלחיצה נפתח וואטסאפ עם הפרטים) */}
      <VolunteerForm whatsappChat={site.whatsapp_chat} whatsappGroup={site.whatsapp_group} />

      {/* רשתות ועוד */}
      <section aria-labelledby="h-follow" className="bg-[var(--paper)] text-[var(--night)]">
        <div className="wrap flex flex-wrap items-center justify-between gap-8 py-14 md:py-20">
          <div>
            <h2 id="h-follow" className="text-[clamp(1.75rem,1.3rem+2vw,2.75rem)]" {...e("follow_title")}>
              {t("follow_title")}
            </h2>
            <p className="max-w-[44ch] pt-4 text-[var(--ink-2)]" {...e("follow_text")}>
              {t("follow_text")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-[var(--night)]/35 px-6 py-3 font-semibold text-[var(--night)] no-underline transition hover:bg-[var(--night)] hover:text-[var(--paper)]"
              {...e("facebook")}
            >
              {t("facebook")}
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-[var(--night)]/35 px-6 py-3 font-semibold text-[var(--night)] no-underline transition hover:bg-[var(--night)] hover:text-[var(--paper)]"
              {...e("instagram")}
            >
              {t("instagram")}
            </a>
            <a href="/donate" className="rounded-full bg-[var(--pink)] px-6 py-3 font-semibold !text-[var(--paper)] no-underline transition hover:brightness-110" {...e("donate")}>
              {t("donate")}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
