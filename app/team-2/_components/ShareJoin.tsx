"use client";
// כפתורי שיתוף לעמוד "הצטרפו אלינו": וואטסאפ והעתקת קישור
import { useState } from "react";
import { JOIN_EVENT, JOIN_URL } from "./joinEvent";
import { t, e } from "./joinText";

export default function ShareJoin() {
  const [copied, setCopied] = useState(false);
  const text = t("share_message")
    .replace("{holiday}", JOIN_EVENT.holiday)
    .replace("{date}", JOIN_EVENT.dateLabel)
    .replace("{url}", JOIN_URL);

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
        <span {...e("share_whatsapp")}>{t("share_whatsapp")}</span>
      </a>
      <button className="dn-btn dn-btn--ghost" type="button" onClick={copy} aria-live="polite">
        <span {...e(copied ? "share_copied" : "share_copy")}>{t(copied ? "share_copied" : "share_copy")}</span>
      </button>
    </div>
  );
}
