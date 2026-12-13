// עמוד 404 (עמוד לא נמצא). שייך לצוות 4 (צוות גלריה ותקשורת).
// app/not-found.tsx רק מציג את הקומפוננטה הזו. עורכים כאן, לא שם.
// לפי האפיון: 404 עם הפניה לבית ולתרומה. האיור: מעטפה של שובר, כמו מכתב שהגיע לכתובת לא נכונה.
import Link from "next/link";
import { site } from "@/app/_shared/content";
import type { Metadata } from "next";
import SystemPage, { Arrow } from "./SystemPage";

export const metadata: Metadata = {
  title: "העמוד לא נמצא - קבוצת שורשים",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SystemPage
      art="envelope"
      eyebrow="404"
      eyebrowNote="העמוד לא נמצא"
      title="הכתובת הזו לא קיימת"
      accent="אבל הדרך לעזור עדיין כאן"
      lead="ייתכן שהקישור ישן - האתר שלנו התחדש, וחלק מהכתובות השתנו. אפשר לחזור לדף הבית, או להמשיך ישר למה שחשוב באמת: שובר וזר פרחים לחג למי שלבד."
      actions={
        <>
          <Link className="sp-btn" href="/donate">
            לתרומה לחג
            <span className="sp-ar">
              <Arrow />
            </span>
          </Link>
          <Link className="sp-btn sp-btn--ghost" href="/">
            חזרה לדף הבית
          </Link>
        </>
      }
      moreTitle="אולי חיפשתם:"
      more={[
        { href: "/about", label: "אודות העמותה" },
        { href: "/volunteer", label: "התנדבות בחלוקות" },
        { href: "/gallery", label: "גלריה" },
        { href: site.whatsapp_chat, label: "כתבו לנו בוואטסאפ", icon: "wa", external: true },
      ]}
    />
  );
}
