// עמוד 404 (עמוד לא נמצא). שייך לצוות 4 (צוות גלריה ותקשורת).
// app/not-found.tsx רק מציג את הקומפוננטה הזו. עורכים כאן, לא שם.
// לפי האפיון: 404 עם הפניה לבית ולתרומה. האיור: מעטפה של שובר, כמו מכתב שהגיע לכתובת לא נכונה.
// הטקסטים נמצאים ב-content/pages/404.json, והעמותה עורכת אותם בפאנל הניהול (עמודים → עמוד 404).
import Link from "next/link";
import { site } from "@/app/_shared/content";
import type { Metadata } from "next";
import { pageText } from "@/app/_shared/editable";
import page404 from "@/content/pages/404.json";
import EditBridge from "@/app/_shared/EditBridge";
import SystemPage, { Arrow } from "./SystemPage";

const { t, e } = pageText("404", page404);

export const metadata: Metadata = {
  title: "העמוד לא נמצא - קבוצת שורשים",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <EditBridge />
      <SystemPage
        edit={(key) => (key === "eyebrow" ? {} : e(key))} // "404" הוא חלק מהאיור, לא נערך
        art="envelope"
        eyebrow="404"
        eyebrowNote={t("eyebrowNote")}
        title={t("title")}
        accent={t("accent")}
        lead={t("lead")}
        actions={
          <>
            <Link className="sp-btn" href="/donate">
              <span {...e("cta_donate")}>{t("cta_donate")}</span>
              <span className="sp-ar">
                <Arrow />
              </span>
            </Link>
            <Link className="sp-btn sp-btn--ghost" href="/">
              <span {...e("cta_home")}>{t("cta_home")}</span>
            </Link>
          </>
        }
        moreTitle={t("moreTitle")}
        more={[
          { href: "/about", label: t("more_about"), editKey: "more_about" },
          {
            href: "/volunteer",
            label: t("more_volunteer"),
            editKey: "more_volunteer",
          },
          {
            href: "/gallery",
            label: t("more_gallery"),
            editKey: "more_gallery",
          },
          {
            href: site.whatsapp_chat,
            label: t("more_whatsapp"),
            icon: "wa",
            external: true,
            editKey: "more_whatsapp",
          },
        ]}
      />
    </>
  );
}
