"use client";
// עמוד שגיאה כללית (משהו השתבש בזמן שהעמוד נטען). שייך לצוות 4 (צוות גלריה ותקשורת).
// app/error.tsx ו-app/global-error.tsx רק מציגים את הקומפוננטה הזו. עורכים כאן, לא שם.
import { useEffect } from "react";
import { site } from "@/app/_shared/content";
import SystemPage, { Arrow } from "./SystemPage";

export default function ErrorView({ error, retry }: { error: unknown; retry?: () => void }) {
  useEffect(() => {
    // נשאר בקונסול של הדפדפן, כדי שמי שמתקן ימצא את הסיבה
    console.error(error);
  }, [error]);

  useEffect(() => {
    // כשהעמוד נופל כבר בשרת, הדפדפן בונה אותו מחדש והסקריפט במסגרת המשותפת (שמדליק את העיצוב) לא רץ.
    // לכן מדליקים אותו כאן, כדי שגם ההדר, הפוטר ודף השגיאה ייראו כמו שאר האתר.
    document.documentElement.classList.add("shr-on", "js");
  }, []);

  // מספר מזהה של התקלה (רק בתקלות מהשרת). עוזר למצוא אותה ביומן של Vercel.
  const digest = error instanceof Error && "digest" in error ? String((error as Error & { digest?: string }).digest ?? "") : "";

  return (
    <SystemPage
      art="bouquet"
      eyebrow="אופס"
      eyebrowNote="תקלה זמנית"
      title="משהו השתבש אצלנו"
      accent="זה לא משהו שעשיתם"
      lead="העמוד לא נטען כמו שצריך. בדרך כלל ניסיון נוסף פותר את זה. אם התקלה חוזרת, נשמח לשמוע - כתבו לנו ונטפל בזה."
      actions={
        <>
          <button type="button" className="sp-btn" onClick={() => (retry ? retry() : location.reload())}>
            לנסות שוב
            <span className="sp-ar">
              <Arrow />
            </span>
          </button>
          {/* קישור רגיל ולא Link: טעינה מלאה של דף הבית, למקרה שהתקלה במעבר בין עמודים */}
          <a className="sp-btn sp-btn--ghost" href="/">
            חזרה לדף הבית
          </a>
        </>
      }
      moreTitle="צריכים אותנו עכשיו?"
      more={[
        { href: site.whatsapp_chat, label: "כתבו לנו בוואטסאפ", icon: "wa", external: true },
        { href: `tel:+972${site.phone.replace(/\D/g, "").replace(/^0/, "")}`, label: site.phone, icon: "phone" },
        { href: "/donate", label: "לתרומה לחג" },
      ]}
      footnote={
        digest ? (
          <p className="sp-code">
            קוד התקלה, למי שמטפל בה: <span dir="ltr">{digest}</span>
          </p>
        ) : null
      }
    />
  );
}
