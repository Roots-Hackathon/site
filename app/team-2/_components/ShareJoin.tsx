"use client";
// כפתורי שיתוף לעמוד "הצטרפו אלינו": וואטסאפ והעתקת קישור
import { useState } from "react";
import { JOIN_EVENT, JOIN_URL } from "./joinEvent";

export default function ShareJoin() {
  const [copied, setCopied] = useState(false);
  const text = `מחפשים מתנדבים עם כלי תחבורה לחלוקת תווי הקנייה ל${JOIN_EVENT.holiday} של קבוצת שורשים, ${JOIN_EVENT.dateLabel} בבוקר. להרשמה: ${JOIN_URL}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(JOIN_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className="actions">
      <a className="dn-btn dn-btn--ghost" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">
        שיתוף בוואטסאפ
      </a>
      <button className="dn-btn dn-btn--ghost" type="button" onClick={copy} aria-live="polite">
        {copied ? "הקישור הועתק" : "העתקת הקישור"}
      </button>
    </div>
  );
}
