"use client";
// עמוד שגיאה כללית (משהו השתבש בזמן שהעמוד נטען). שייך לצוות 4 (צוות גלריה ותקשורת).
// app/error.tsx ו-app/global-error.tsx רק מציגים את הקומפוננטה הזו. עורכים כאן, לא שם.
// הטקסטים נמצאים ב-content/pages/error.json, והעמותה עורכת אותם בפאנל הניהול (עמודים → עמוד שגיאה).
import { useEffect } from "react";
import { site } from "@/app/_shared/content";
import { pageText } from "@/app/_shared/editable";
import EditBridge from "@/app/_shared/EditBridge";
import pageData from "@/content/pages/error.json";
import SystemPage, { Arrow } from "./SystemPage";

const { t, e } = pageText("error", pageData);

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
    <>
    <EditBridge />
    <SystemPage
      edit={e}
      art="bouquet"
      eyebrow={t("eyebrow")}
      eyebrowNote={t("eyebrowNote")}
      title={t("title")}
      accent={t("accent")}
      lead={t("lead")}
      actions={
        <>
          <button type="button" className="sp-btn" onClick={() => (retry ? retry() : location.reload())}>
            <span {...e("cta_retry")}>{t("cta_retry")}</span>
            <span className="sp-ar">
              <Arrow />
            </span>
          </button>
          {/* קישור רגיל ולא Link: טעינה מלאה של דף הבית, למקרה שהתקלה במעבר בין עמודים */}
          <a className="sp-btn sp-btn--ghost" href="/">
            <span {...e("cta_home")}>{t("cta_home")}</span>
          </a>
        </>
      }
      moreTitle={t("moreTitle")}
      more={[
        { href: site.whatsapp_chat, label: t("more_whatsapp"), icon: "wa", external: true, editKey: "more_whatsapp" },
        { href: `tel:+972${site.phone.replace(/\D/g, "").replace(/^0/, "")}`, label: site.phone, icon: "phone" },
        { href: "/donate", label: t("more_donate"), editKey: "more_donate" },
      ]}
      footnote={
        digest ? (
          <p className="sp-code">
            <span {...e("code_label")}>{t("code_label")}</span> <span dir="ltr">{digest}</span>
          </p>
        ) : null
      }
    />
    </>
  );
}
