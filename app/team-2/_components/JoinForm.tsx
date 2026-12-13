"use client";
// טופס ההרשמה לחלוקה. כרגע השליחה פיקטיבית: הפרטים לא נשלחים לשום מקום.
// בהמשך הטופס ישלח את ההרשמה למייל של העמותה.
import { useState } from "react";
import Link from "next/link";
import Arrow from "./Arrow";
import { JOIN_EVENT } from "./joinEvent";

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
        <h2>{name ? `תודה, ${name}!` : "תודה!"} נרשמתם לחלוקה</h2>
        <p className="sub">
          מספר ימים לפני החלוקה נשלח אליכם מייל עם המיקום המדויק וההנחיות. נתראה ב{JOIN_EVENT.dateLabel}.
        </p>
        {wantsGroup && (
          <a className="dn-btn" href={JOIN_EVENT.whatsappGroup} target="_blank" rel="noopener">
            <span>
              להצטרפות לקבוצת הוואטסאפ
              <small>עדכונים על החלוקה הקרובה בלבד</small>
            </span>
            <span className="dn-ar">
              <Arrow />
            </span>
          </a>
        )}
        <Link className="dn-btn dn-btn--ghost" href="/donate">
          רוצים לעזור גם בתרומה?
        </Link>
      </div>
    );
  }

  return (
    <form className="dn-box dn-join-box" onSubmit={onSubmit} noValidate aria-labelledby="h-join-form">
      <h2 id="h-join-form">הרשמה לחלוקה</h2>
      <p className="sub">
        {JOIN_EVENT.dateLabel}, {JOIN_EVENT.timeLabel}, {JOIN_EVENT.area}
      </p>

      <div className="dn-fields">
        <label className="dn-field">
          <span>שם מלא</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="dn-field">
          <span>מייל</span>
          <input name="email" type="email" autoComplete="email" dir="ltr" required />
        </label>
        <label className="dn-field">
          <span>טלפון</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" pattern="[0-9+\-\s]{9,15}" required />
        </label>

        <fieldset className="dn-choice">
          <legend>שעת הגעה</legend>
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
            כמה רכבים תביאו? <i>(לא חובה)</i>
          </span>
          <input name="vehicles" type="number" min={0} max={20} inputMode="numeric" placeholder="למשל 1" />
        </label>

        <fieldset className="dn-choice">
          <legend>איך לעדכן אתכם?</legend>
          <div className="opts opts--stack">
            <label>
              <input type="radio" name="updates" value="whatsapp" required defaultChecked />
              <span>בקבוצת הוואטסאפ השקטה (רק על החלוקה הקרובה)</span>
            </label>
            <label>
              <input type="radio" name="updates" value="email" required />
              <span>רק במייל, בלי וואטסאפ</span>
            </label>
          </div>
        </fieldset>

        <label className="dn-field">
          <span>
            הערות <i>(נרשמים כחברה? כתבו את שם החברה)</i>
          </span>
          <textarea name="notes" rows={3} />
        </label>

        <label className="agree">
          <input type="checkbox" name="newsletter" value="yes" />
          <span>אשמח לקבל במייל הזמנות להתנדבויות הבאות. אפשר להסיר את ההרשמה בכל עת.</span>
        </label>
      </div>

      <button className="dn-btn" type="submit" disabled={status === "sending"}>
        <span>{status === "sending" ? "שולחים..." : "אני בפנים, רשמו אותי"}</span>
        <span className="dn-ar">
          <Arrow />
        </span>
      </button>
      <p className="dn-join-legal">
        הפרטים משמשים רק לתיאום החלוקה. <Link href="/privacy">מדיניות הפרטיות</Link>
      </p>
    </form>
  );
}
