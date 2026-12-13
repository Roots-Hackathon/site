"use client";
// פרטי החשבון להעברה בנקאית, עם כפתור העתקה לכל מספר
import { useState } from "react";
import { BANK, EMAIL } from "./links";

function Row({ label, value, copy }: { label: string; value: string; copy?: string }) {
  const [done, setDone] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy ?? value);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* הדפדפן לא אפשר העתקה, המספר עדיין מוצג */
    }
  };
  return (
    <div className="row">
      <div>
        <dt>{label}</dt>
        <dd dir="ltr" style={{ textAlign: "end" }}>{value}</dd>
      </div>
      <button type="button" className="copy" onClick={onCopy} aria-label={`העתקת ${label}`}>
        <span aria-live="polite">{done ? "הועתק" : "העתקה"}</span>
      </button>
    </div>
  );
}

export default function BankDetails() {
  return (
    <section className="dn-bank" id="bank" aria-labelledby="h-bank" tabIndex={-1}>
      <h3 id="h-bank">פרטי החשבון להעברה בנקאית</h3>
      <ul className="notes">
        <li>
          <b>חובה לרשום מספר תעודת זהות בפרטי ההעברה</b>, לפי מערכת &quot;תרומות ישראל&quot; של רשות המסים (בתוקף מינואר 2026).
        </li>
        <li>
          הבנק מעביר לנו רק את שם התורם. כדי שנשלח קבלה, שלחו שם, תעודת זהות וכתובת מגורים או מייל אל{" "}
          <a href={`mailto:${EMAIL}`}>
            <span dir="ltr">{EMAIL}</span>
          </a>
          .
        </li>
      </ul>
      <dl>
        <div className="row">
          <div>
            <dt>שם החשבון</dt>
            <dd>
              {BANK.name} · {BANK.bank}
            </dd>
            <dt>סניף {BANK.branch}, {BANK.branchAddress}</dt>
          </div>
        </div>
        <Row label="מספר סניף" value={BANK.branch} />
        <Row label="מספר חשבון" value={BANK.account} />
      </dl>
      <details>
        <summary>להעברה מחו&quot;ל (SWIFT ו-IBAN)</summary>
        <dl className="intl">
          <Row label="IBAN" value={BANK.iban} />
          <Row label="SWIFT" value={BANK.swift} />
          <div className="row">
            <div>
              <dt>Bank</dt>
              <dd dir="ltr" style={{ textAlign: "end" }}>
                {BANK.intlAddress}, Account no. {BANK.account}
              </dd>
            </div>
          </div>
        </dl>
      </details>
    </section>
  );
}
