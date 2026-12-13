"use client";
// עמוד השגיאה למקרה שהמסגרת של האתר עצמה (layout) נפלה. מחליף את כל העמוד, ולכן מביא בעצמו את העיצוב המשותף.
// התוכן שלו שייך לצוות 4 ונמצא ב-app/team-4/_components/ErrorView.tsx.
import "./globals.css";
import { css } from "./_shared/chrome";
import ErrorView from "./team-4/_components/ErrorView";

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="he" dir="rtl" className="shr-on js">
      <body style={{ margin: 0, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <title>תקלה זמנית - קבוצת שורשים</title>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <ErrorView error={error} retry={retry} />
      </body>
    </html>
  );
}
