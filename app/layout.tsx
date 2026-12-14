import type { Metadata } from "next";
import "./globals.css";
import { css, headerHtml, footerHtml, headScripts } from "./_shared/chrome";
import ChromeScripts from "./_shared/ChromeScripts";
import { withLogo, logoCss } from "./_shared/logo";
import HebrewWrap from "./_shared/HebrewWrap";
import A11yWidget from "./team-3/_components/a11y/A11yWidget";
import { prepaint } from "./team-3/_components/a11y/settings";

// קובץ משותף. שייך לצוות שאחראי על "המשותף" לפי TEAMS.md.
// ההדר, הפוטר ושפת העיצוב (מהעיצוב של דף הבית) מלווים את כל העמודים. הם נמצאים ב-app/_shared/chrome.ts.

export const metadata: Metadata = {
  title: "קבוצת שורשים",
  description: "אנשים למען אנשים. עמותה בהתנדבות מלאה למען קשישים עריריים, ניצולי שואה ומשפחות בתל אביב-יפו",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <style dangerouslySetInnerHTML={{ __html: css + logoCss }} />
        {/* מוסיף את המחלקות של העיצוב לפני שהעמוד מוצג, כדי שלא יהבהב */}
        <script dangerouslySetInnerHTML={{ __html: headScripts.join(";\n") }} />
        {/* הגדרות הנגישות ששמר המבקר, לפני שהעמוד מוצג (צוות 3) */}
        <script dangerouslySetInnerHTML={{ __html: prepaint }} />
        <div dangerouslySetInnerHTML={{ __html: withLogo(headerHtml, "header") }} style={{ display: "contents" }} />
        <div id="content" className="flex flex-1 flex-col">
          {children}
        </div>
        <div dangerouslySetInnerHTML={{ __html: withLogo(footerHtml, "footer") }} style={{ display: "contents" }} />
        <ChromeScripts />
        <HebrewWrap />
        <A11yWidget />
      </body>
    </html>
  );
}
