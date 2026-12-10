// דף הבית - קבוצת שורשים. עיצוב: קרן ארליכמן (הקובץ המקורי: design/keren-arlihman).
// העיצוב, התוכן והסקריפטים נמצאים ב-app/_home. התמונות ב-public/home.
import type { Metadata } from "next";
import { css, html, jsonLd, headScripts, title, description } from "./_home/content";
import HomeScripts from "./_home/HomeScripts";

export const metadata: Metadata = { title, description };

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {/* מוסיף את המחלקות לפני שהעמוד מוצג, כדי שלא יהבהב */}
      <script dangerouslySetInnerHTML={{ __html: headScripts.join(";\n") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div id="shr-home" dangerouslySetInnerHTML={{ __html: html }} />
      <HomeScripts />
    </>
  );
}
