"use client";
// תיבת התרומה: אישור התקנון פותח את כל דרכי התרומה (דרישה של העמותה)
import Link from "next/link";
import { useId, useState } from "react";
import Arrow from "./Arrow";
import BankDetails from "./BankDetails";
import { PAYPAL_URL, PAYPLUS_URL } from "./links";
import { t, e } from "./donateText";

export default function DonateBox() {
  const [agreed, setAgreed] = useState(false);
  const [bankOpen, setBankOpen] = useState(false);
  const hintId = useId();
  const locked = !agreed;
  const lockProps = locked ? { "aria-disabled": true as const, "aria-describedby": hintId, tabIndex: 0 } : {};

  return (
    <div className="dn-box" id="donate-box">
      <h2 {...e("box_title")}>{t("box_title")}</h2>
      <p className="sub" {...e("box_sub")}>{t("box_sub")}</p>

      <label className={`agree${agreed ? " on" : ""}`}>
        <input type="checkbox" checked={agreed} onChange={(ev) => setAgreed(ev.target.checked)} />
        <span>
          <span {...e("agree_before")}>{t("agree_before")}</span>{" "}
          <Link href="/terms">
            <span {...e("agree_terms_link")}>{t("agree_terms_link")}</span>
          </Link>{" "}
          <span {...e("agree_middle")}>{t("agree_middle")}</span>{" "}
          <Link href="/privacy">
            <span {...e("agree_privacy_link")}>{t("agree_privacy_link")}</span>
          </Link>
        </span>
      </label>
      <p className="hint" id={hintId} aria-live="polite">
        {locked ? <span {...e("agree_hint")}>{t("agree_hint")}</span> : ""}
      </p>

      <div className="dn-ways">
        <a
          className="dn-btn"
          href={locked ? undefined : PAYPLUS_URL}
          role={locked ? "link" : undefined}
          {...lockProps}
        >
          <span>
            <span {...e("secure_btn")}>{t("secure_btn")}</span>
            <small {...e("secure_btn_note")}>{t("secure_btn_note")}</small>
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
            <small {...e("paypal_note")}>{t("paypal_note")}</small>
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
            <span {...e("bank_btn")}>{t("bank_btn")}</span>
            <small {...e(bankOpen ? "bank_btn_hide" : "bank_btn_show")}>{t(bankOpen ? "bank_btn_hide" : "bank_btn_show")}</small>
          </button>
        </div>
      </div>

      {agreed && bankOpen && <BankDetails />}

      <p className="dn-tax">
        <i aria-hidden="true" />
        <span {...e("tax_note")}>{t("tax_note")}</span>
      </p>
    </div>
  );
}
