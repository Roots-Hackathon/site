// גלריה ותקשורת. שייך לצוות 4 (צוות גלריה ותקשורת). כל מה שבתיקייה team-4 שייך לצוות 4 בלבד.
// קומפוננטות של הצוות: app/team-4/_components · תמונות: public/team-4
// הכתובת באתר: /gallery
//
// הצבעים והפונטים (--night, --paper, --f-text...) מגיעים מהעיצוב המשותף ב-app/_shared/chrome.ts.

import type { Metadata } from "next";
import PhotoGrid from "./_components/PhotoGrid";
import VideoList, { type Video } from "./_components/VideoList";
import { photos } from "./_components/photos";

export const metadata: Metadata = {
  title: "גלריה - קבוצת שורשים",
  description:
    "תמונות וסרטונים מהחלוקות של קבוצת שורשים לפני החגים: שוברי מזון, זרי פרחים ומתנדבים שמביאים חג לקשישים, לניצולי שואה ולמשפחות בתל אביב-יפו.",
  openGraph: {
    title: "גלריה - קבוצת שורשים",
    description: "התמונות. האנשים. הנתינה.",
    images: [{ url: "/team-4/gallery-17.webp", width: 1600, height: 1066 }],
  },
};

const videos: Video[] = [
  { id: "f1UnjK9aFZQ", title: "ערוץ 2, כתבה של אילן לוקאץ' - פסח תשע\"ז, \"מבצע ארז\"" },
  { id: "oVSpQIApY0E", title: "תמי שכנאי - ראיון אצל אלון גל" },
  { id: "tk9eP8PQFSI", title: "סעודת מלאכים בגיא פינס" },
  { id: "ZFW9Bcb1mSU", title: "קבוצת שורשים, פסח תשע\"ה - 2015" },
  { id: "RWL1l5l004o", title: "שגב משה עם קבוצת שורשים, ראש השנה 2008" },
];

const LINKS = {
  facebook: "https://www.facebook.com/ShorashimGroup",
  instagram: "https://www.instagram.com/shorashimgroup",
  youtube: "https://www.youtube.com/channel/UC7Kne06-eFrv2vb2Lo5oi2A",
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
/* שורות התמונות הנעות */
.g-track{display:flex;width:max-content;animation:g-marq linear infinite}
.g-track>li{padding-right:12px}
@media (min-width:768px){.g-track>li{padding-right:16px}}
.g-track.g-rev{animation-direction:reverse}
@keyframes g-marq{to{transform:translateX(-50%)}}
.g-row:hover .g-track,.g-row:focus-within .g-track,.g-paused .g-track{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.g-track{animation:none}.g-row{overflow-x:auto}.g-dup,.g-pause{display:none}}
`;

export default function GalleryPage() {
  return (
    <main className="gallery-page flex-1 bg-[var(--paper)] text-[var(--ink)]">
      <style dangerouslySetInnerHTML={{ __html: pageStyles }} />

      {/* פתיחה: הטקסט מימין, הצורות של השפה העיצובית בצד שמאל */}
      <header className="relative mx-auto w-full max-w-[1360px] overflow-x-clip px-5 pb-10 pt-14 md:px-10 md:pb-14 md:pt-20">
        <span aria-hidden="true" className="g-mark m1" />
        <span aria-hidden="true" className="g-mark m2" />
        <span aria-hidden="true" className="g-mark m3" />
        {/* רווחים בפסקאות כ-padding: העיצוב המשותף מאפס margin של p */}
        <p className="relative pb-5 font-semibold text-[var(--forest)]">גלריה</p>
        <h1 className="relative text-[clamp(2.5rem,1.6rem+4vw,4.75rem)] text-[var(--night)]">קבוצת שורשים בתמונות.</h1>
        <p className="relative max-w-[38ch] pt-6 text-[var(--ink-2)]">
          הצצה לחלוקות שלנו לפני החגים: שובר מזון, זר פרחים והרבה אנשים טובים. תודה לכל התורמים והמתנדבים - בלעדיכם זה
          לא היה קורה.
        </p>
      </header>

      {/* תמונות */}
      <section aria-labelledby="h-photos" className="w-full pb-16 md:pb-24">
        <div className="mx-auto mb-6 flex w-full max-w-[1360px] flex-wrap items-end justify-between gap-4 px-5 md:px-10">
          <h2 id="h-photos" className="text-[clamp(1.75rem,1.3rem+2vw,2.75rem)] text-[var(--night)]">
            רגעים מהחלוקות
          </h2>
          <p className="text-base text-[var(--ink-2)]">לחצו על תמונה כדי להגדיל אותה ולראות את שם הצלם.</p>
        </div>
        <PhotoGrid photos={photos} />
        <p className="mx-auto flex w-full max-w-[1360px] flex-wrap gap-x-6 gap-y-2 px-5 pt-8 text-base md:px-10">
          <span className="text-[var(--ink-2)]">עוד תמונות מכל החלוקות:</span>
          <a href={LINKS.facebook} target="_blank" rel="noopener" className="font-semibold text-[var(--forest)] underline underline-offset-4">
            באלבומים שלנו בפייסבוק
          </a>
          <a href={LINKS.instagram} target="_blank" rel="noopener" className="font-semibold text-[var(--forest)] underline underline-offset-4">
            באינסטגרם
          </a>
        </p>
      </section>

      {/* וידאו */}
      <section aria-labelledby="h-videos" className="bg-[var(--stone)]/50 py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="h-videos" className="text-[clamp(1.75rem,1.3rem+2vw,2.75rem)] text-[var(--night)]">
              כתבות וסרטונים
            </h2>
            <a href={LINKS.youtube} target="_blank" rel="noopener" className="text-base font-semibold text-[var(--forest)] underline underline-offset-4">
              לערוץ היוטיוב שלנו
            </a>
          </div>
          <VideoList videos={videos} />
        </div>
      </section>

      {/* הנעה לפעולה */}
      <section aria-labelledby="h-cta" className="bg-[var(--night)] py-16 text-[var(--paper)] md:py-20">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-10">
          <h2 id="h-cta" className="text-[clamp(1.75rem,1.3rem+2vw,2.75rem)]">רוצים להיות בתמונה הבאה?</h2>
          <div className="flex flex-wrap gap-3">
            <a href="/donate" className="inline-flex min-h-14 items-center rounded-full bg-[var(--pink)] px-7 text-lg font-semibold text-[var(--paper)] transition hover:brightness-110">
              לתרומה
            </a>
            <a href="/volunteer" className="inline-flex min-h-14 items-center rounded-full border-[1.5px] border-[var(--paper)]/60 px-7 text-lg font-semibold transition hover:bg-[var(--paper)] hover:text-[var(--night)]">
              להתנדבות
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
