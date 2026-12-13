"use client";
// פרטי החשבון להעברה בנקאית, עם כפתור העתקה לכל מספר
import { useState } from "react";
import { BANK, EMAIL } from "./links";
import { t, e } from "./donateText";

function Row({ label, labelKey, value, copy }: { label: string; labelKey?: string; value: string; copy?: string }) {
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
        <dt {...(labelKey ? e(labelKey) : {})}>{label}</dt>
        <dd dir="ltr" style={{ textAlign: "end" }}>{value}</dd>
      </div>
      <button type="button" className="copy" onClick={onCopy} aria-label={`${t("bank_copy_aria")} ${label}`}>
        <span aria-live="polite" {...e(done ? "bank_copied" : "bank_copy")}>{t(done ? "bank_copied" : "bank_copy")}</span>
      </button>
    </div>
  );
}

export default function BankDetails() {
  return (
    <section className="dn-bank" id="bank" aria-labelledby="h-bank" tabIndex={-1}>
      <h3 id="h-bank" {...e("bank_title")}>{t("bank_title")}</h3>
      <ul className="notes">
        <li>
          <b {...e("bank_note_1_bold")}>{t("bank_note_1_bold")}</b>
          <span {...e("bank_note_1_rest")}>{t("bank_note_1_rest")}</span>
        </li>
        <li>
          <span {...e("bank_note_2")}>{t("bank_note_2")}</span>{" "}
          <a href={`mailto:${EMAIL}`}>
            <span dir="ltr">{EMAIL}</span>
          </a>
          .
        </li>
      </ul>
      <dl>
        <div className="row">
          <div>
            <dt {...e("bank_account_name_label")}>{t("bank_account_name_label")}</dt>
            <dd>
              {BANK.name} · {BANK.bank}
            </dd>
            <dt>
              <span {...e("bank_branch_prefix")}>{t("bank_branch_prefix")}</span> {BANK.branch}, {BANK.branchAddress}
            </dt>
          </div>
        </div>
        <Row label={t("bank_branch_label")} labelKey="bank_branch_label" value={BANK.branch} />
        <Row label={t("bank_account_label")} labelKey="bank_account_label" value={BANK.account} />
      </dl>
      <details>
        <summary>
          <span {...e("bank_intl_summary")}>{t("bank_intl_summary")}</span>
        </summary>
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
