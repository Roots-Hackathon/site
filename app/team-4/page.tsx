// גלריה ותקשורת. שייך לצוות 4 (צוות גלריה ותקשורת). כל מה שבתיקייה team-4 שייך לצוות 4 בלבד.
// קומפוננטות של הצוות: app/team-4/_components · תמונות: public/team-4
// הכתובת באתר: /gallery
//
// הצבעים והפונטים (--night, --paper, --f-text...) מגיעים מהעיצוב המשותף ב-app/_shared/chrome.ts.
// הטקסטים בעמוד נמצאים ב-content/pages/gallery.json, והעמותה עורכת אותם בפאנל הניהול (עמודים → גלריה).
// מתקנים טקסט שם, לא כאן.

import type { Metadata } from "next";
import PhotoGrid from "./_components/PhotoGrid";
import { photos } from "./_components/photos";
import { pageText } from "@/app/_shared/editable";
import EditBridge from "@/app/_shared/EditBridge";
import pageData from "@/content/pages/gallery.json";

const { t, e } = pageText("gallery", pageData);

export const metadata: Metadata = {
  title: "גלריה - קבוצת שורשים",
  description:
    "תמונות מהחלוקות של קבוצת שורשים לפני החגים: שוברי מזון, זרי פרחים ומתנדבים שמביאים חג לקשישים, לניצולי שואה ולמשפחות בתל אביב-יפו.",
  openGraph: {
    title: "גלריה - קבוצת שורשים",
    description: "קבוצת שורשים בתמונות.",
    images: [{ url: "/team-4/gallery-17.webp", width: 1600, height: 1066 }],
  },
};

const LINKS = {
  facebook: "https://www.facebook.com/ShorashimGroup",
  instagram: "https://www.instagram.com/shorashimgroup",
};

// הכותרות בעמוד הזה ב-Talent ולא ב-Discovery: בפונט Discovery לאות מ' יש חריץ שנראה כמו חור.
const pageStyles = `
.gallery-page{font-family:var(--f-text);font-size:1.1875rem;line-height:1.65}
:root .gallery-page :is(h1,h2){font-family:var(--f-text);font-weight:600;line-height:1.08;text-wrap:balance}
/* הצורות של השפה העיצובית (הסימן של הלוגו, כמו בדף הבית) */
.g-mark{position:absolute;aspect-ratio:752/700;pointer-events:none;
  -webkit-mask:url("/team-4/mark.png") center/100% 100% no-repeat;mask:url("/team-4/mark.png") center/100% 100% no-repeat;
  animation:g-float 9s ease-in-out infinite alternate}
.g-mark.m1{background:var(--pink);width:clamp(110px,12vw,190px);inset-block-start:12%;inset-inline-end:5%;rotate:-38deg}
.g-mark.m2{background:var(--sand);width:clamp(80px,8.5vw,140px);inset-block-end:6%;inset-inline-end:17%;rotate:22deg;animation-delay:-3s}
.g-mark.m3{background:var(--mint);width:clamp(54px,5.5vw,90px);inset-block-start:58%;inset-inline-end:1%;rotate:64deg;animation-delay:-6s}
@keyframes g-float{to{translate:0 -10px}}
@media (max-width:1023px){.g-mark{display:none}}
@media (prefers-reduced-motion:reduce){.g-mark{animation:none}}
`;

export default function GalleryPage() {
  return (
    <main className="gallery-page flex-1 bg-[var(--paper)] text-[var(--ink)]">
      <EditBridge />
      <style dangerouslySetInnerHTML={{ __html: pageStyles }} />

      {/* פתיחה: הטקסט מימין, הצורות של השפה העיצובית בצד שמאל */}
      <header className="wrap relative overflow-x-clip pb-10 pt-14 md:pb-14 md:pt-20">
        <span aria-hidden="true" className="g-mark m1" />
        <span aria-hidden="true" className="g-mark m2" />
        <span aria-hidden="true" className="g-mark m3" />
        {/* רווחים בפסקאות כ-padding: העיצוב המשותף מאפס margin של p */}
        <p className="relative pb-5 font-semibold text-[var(--forest)]" {...e("eyebrow")}>
          {t("eyebrow")}
        </p>
        <h1 className="relative text-[clamp(2.5rem,1.6rem+4vw,4.75rem)] text-[var(--night)]" {...e("title")}>
          {t("title")}
        </h1>
        <p className="relative max-w-[38ch] pt-6 text-[var(--ink-2)]" {...e("intro")}>
          {t("intro")}
        </p>
      </header>

      {/* תמונות */}
      <section aria-labelledby="h-photos" className="wrap pb-16 md:pb-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="h-photos" className="text-[clamp(1.75rem,1.3rem+2vw,2.75rem)] text-[var(--night)]" {...e("photos_title")}>
            {t("photos_title")}
          </h2>
          <p className="text-base text-[var(--ink-2)]" {...e("photos_hint")}>
            {t("photos_hint")}
          </p>
        </div>
        <PhotoGrid photos={photos} />
        <p className="flex flex-wrap gap-x-6 gap-y-2 pt-8 text-base">
          <span className="text-[var(--ink-2)]" {...e("more_photos")}>
            {t("more_photos")}
          </span>
          <a href={LINKS.facebook} target="_blank" rel="noopener" className="font-semibold text-[var(--forest)] underline underline-offset-4">
            <span {...e("facebook_link")}>{t("facebook_link")}</span>
          </a>
          <a href={LINKS.instagram} target="_blank" rel="noopener" className="font-semibold text-[var(--forest)] underline underline-offset-4">
            <span {...e("instagram_link")}>{t("instagram_link")}</span>
          </a>
        </p>
      </section>

      {/* הנעה לפעולה */}
      <section aria-labelledby="h-cta" className="bg-[var(--night)] py-16 text-[var(--paper)] md:py-20">
        <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 id="h-cta" className="text-[clamp(1.75rem,1.3rem+2vw,2.75rem)]" {...e("cta_title")}>
            {t("cta_title")}
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href="/donate" className="inline-flex min-h-14 items-center rounded-full bg-[var(--pink)] px-7 text-lg font-semibold text-[var(--paper)] transition hover:brightness-110">
              <span {...e("cta_donate")}>{t("cta_donate")}</span>
            </a>
            <a href="/volunteer" className="inline-flex min-h-14 items-center rounded-full border-[1.5px] border-[var(--paper)]/60 px-7 text-lg font-semibold transition hover:bg-[var(--paper)] hover:text-[var(--night)]">
              <span {...e("cta_volunteer")}>{t("cta_volunteer")}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
