"use client";
// תיבת התרומה: אישור התקנון פותח את כל דרכי התרומה (דרישה של העמותה)
import Link from "next/link";
import { useId, useState } from "react";
import Arrow from "./Arrow";
import BankDetails from "./BankDetails";
import { PAYPAL_URL, PAYPLUS_URL } from "./links";

export default function DonateBox() {
  const [agreed, setAgreed] = useState(false);
  const [bankOpen, setBankOpen] = useState(false);
  const hintId = useId();
  const locked = !agreed;
  const lockProps = locked ? { "aria-disabled": true as const, "aria-describedby": hintId, tabIndex: 0 } : {};

  return (
    <div className="dn-box" id="donate-box">
      <h2>בחרו איך לתרום</h2>
      <p className="sub">את הסכום בוחרים בדף התשלום המאובטח.</p>

      <label className={`agree${agreed ? " on" : ""}`}>
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        <span>
          קראתי ואני מאשר/ת את <Link href="/terms">תקנון האתר</Link> ואת <Link href="/privacy">מדיניות הפרטיות</Link>
        </span>
      </label>
      <p className="hint" id={hintId} aria-live="polite">
        {locked ? "כדי להמשיך, סמנו את האישור" : ""}
      </p>

      <div className="dn-ways">
        <a
          className="dn-btn"
          href={locked ? undefined : PAYPLUS_URL}
          role={locked ? "link" : undefined}
          {...lockProps}
        >
          <span>
            לתרומה מאובטחת
            <small>אשראי, ביט או Google Pay · עד 12 תשלומים</small>
          </span>
          <span className="dn-ar">
            <Arrow />
          </span>
        </a>

        <div className="alt">
          <a
            className="dn-btn dn-btn--ghost"
            href={locked ? undefined : PAYPAL_URL}
            role={locked ? "link" : undefined}
            target="_blank"
            rel="noopener"
            {...lockProps}
          >
            PayPal
            <small>אפשר גם בלי חשבון</small>
          </a>
          <button
            type="button"
            className="dn-btn dn-btn--ghost"
            disabled={locked}
            aria-describedby={locked ? hintId : undefined}
            aria-expanded={bankOpen}
            aria-controls="bank"
            onClick={() => setBankOpen((v) => !v)}
          >
            העברה בנקאית
            <small>{bankOpen ? "הסתרת הפרטים" : "פרטי החשבון"}</small>
          </button>
        </div>
      </div>

      {agreed && bankOpen && <BankDetails />}

      <p className="dn-tax">
        <i aria-hidden="true" />
        35% מהתרומה חוזרים אליכם בזיכוי ממס לפי סעיף 46
      </p>
    </div>
  );
}
