"use client";
// טופס ההרשמה לחלוקה. כרגע השליחה פיקטיבית: הפרטים לא נשלחים לשום מקום.
// בהמשך הטופס ישלח את ההרשמה למייל של העמותה.
import { useState } from "react";
import Link from "next/link";
import Arrow from "./Arrow";
import { JOIN_EVENT } from "./joinEvent";
import { t, e } from "./joinText";

export default function JoinForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [name, setName] = useState("");
  const [wantsGroup, setWantsGroup] = useState(true);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    setName(String(data.get("name") || "").trim().split(" ")[0]);
    setWantsGroup(data.get("updates") === "whatsapp");
    setStatus("sending");
    // שליחה פיקטיבית. כאן תתווסף השליחה למייל של העמותה.
    await new Promise((r) => setTimeout(r, 700));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="dn-box dn-join-box" role="status" aria-live="polite">
        <p className="dn-join-ok" aria-hidden="true">✓</p>
        <h2>
          {name ? t("sent_thanks_named").replace("{name}", name) : <span {...e("sent_thanks")}>{t("sent_thanks")}</span>}{" "}
          <span {...e("sent_title_rest")}>{t("sent_title_rest")}</span>
        </h2>
        <p className="sub">
          <span {...e("sent_text")}>{t("sent_text")}</span>
          {JOIN_EVENT.dateLabel}.
        </p>
        {wantsGroup && (
          <a className="dn-btn" href={JOIN_EVENT.whatsappGroup} target="_blank" rel="noopener">
            <span>
              <span {...e("sent_group_btn")}>{t("sent_group_btn")}</span>
              <small {...e("sent_group_note")}>{t("sent_group_note")}</small>
            </span>
            <span className="dn-ar">
              <Arrow />
            </span>
          </a>
        )}
        <Link className="dn-btn dn-btn--ghost" href="/donate">
          <span {...e("sent_donate")}>{t("sent_donate")}</span>
        </Link>
      </div>
    );
  }

  return (
    <form className="dn-box dn-join-box" onSubmit={onSubmit} noValidate aria-labelledby="h-join-form">
      <h2 id="h-join-form" {...e("form_title")}>{t("form_title")}</h2>
      <p className="sub">
        {JOIN_EVENT.dateLabel}, {JOIN_EVENT.timeLabel}, {JOIN_EVENT.area}
      </p>

      <div className="dn-fields">
        <label className="dn-field">
          <span {...e("field_name")}>{t("field_name")}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="dn-field">
          <span {...e("field_email")}>{t("field_email")}</span>
          <input name="email" type="email" autoComplete="email" dir="ltr" required />
        </label>
        <label className="dn-field">
          <span {...e("field_phone")}>{t("field_phone")}</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" pattern="[0-9+\-\s]{9,15}" required />
        </label>

        <fieldset className="dn-choice">
          <legend {...e("field_arrival")}>{t("field_arrival")}</legend>
          <div className="opts">
            {JOIN_EVENT.arrivalTimes.map((t, i) => (
              <label key={t}>
                <input type="radio" name="arrival" value={t} required defaultChecked={i === 0} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="dn-field">
          <span>
            <span {...e("field_vehicles")}>{t("field_vehicles")}</span> <i {...e("field_optional")}>{t("field_optional")}</i>
          </span>
          <input name="vehicles" type="number" min={0} max={20} inputMode="numeric" placeholder={t("field_vehicles_placeholder")} {...e("field_vehicles_placeholder", "placeholder")} />
        </label>

        <fieldset className="dn-choice">
          <legend {...e("field_updates")}>{t("field_updates")}</legend>
          <div className="opts opts--stack">
            <label>
              <input type="radio" name="updates" value="whatsapp" required defaultChecked />
              <span {...e("updates_whatsapp")}>{t("updates_whatsapp")}</span>
            </label>
            <label>
              <input type="radio" name="updates" value="email" required />
              <span {...e("updates_email")}>{t("updates_email")}</span>
            </label>
          </div>
        </fieldset>

        <label className="dn-field">
          <span>
            <span {...e("field_notes")}>{t("field_notes")}</span> <i {...e("field_notes_hint")}>{t("field_notes_hint")}</i>
          </span>
          <textarea name="notes" rows={3} />
        </label>

        <label className="agree">
          <input type="checkbox" name="newsletter" value="yes" />
          <span {...e("newsletter")}>{t("newsletter")}</span>
        </label>
      </div>

      <button className="dn-btn" type="submit" disabled={status === "sending"}>
        <span {...e(status === "sending" ? "submit_sending" : "submit")}>{t(status === "sending" ? "submit_sending" : "submit")}</span>
        <span className="dn-ar">
          <Arrow />
        </span>
      </button>
      <p className="dn-join-legal">
        <span {...e("legal")}>{t("legal")}</span>{" "}
        <Link href="/privacy">
          <span {...e("legal_privacy_link")}>{t("legal_privacy_link")}</span>
        </Link>
      </p>
    </form>
  );
}
