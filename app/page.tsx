// דף הבית - קבוצת שורשים. עיצוב: קרן ארליכמן (הקובץ המקורי: design/keren-arlihman).
// התוכן והסקריפטים נמצאים ב-app/_home. ההדר, הפוטר וה-css משותפים: app/_shared/chrome.ts. התמונות ב-public/home.
import type { Metadata } from "next";
import { html, jsonLd, title, description } from "./_home/content";
import HomeScripts from "./_home/HomeScripts";
import EditBridge from "@/app/_shared/EditBridge";

export const metadata: Metadata = { title, description };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div id="shr-home" dangerouslySetInnerHTML={{ __html: html }} />
      <HomeScripts />
      <EditBridge />
    </>
  );
}
