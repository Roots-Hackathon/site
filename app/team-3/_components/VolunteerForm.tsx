"use client";
// טופס "נשמח להכיר", אותו טופס כמו בדף הבית (העיצוב: .vol / .form / .field / .choice / .btn ב-app/_shared/chrome.ts).
// ההבדל: כאן הטופס באמת שולח. אין שרת, אז בלחיצה נפתח וואטסאפ עם הפרטים כבר כתובים, ונשאר רק ללחוץ "שליחה".
// מספר הוואטסאפ וקישור הקבוצה מגיעים מ-content/site.json.

import { useRef, useState } from "react";

const KINDS = { holiday: "חלוקה בחג", regular: "התנדבות קבועה" } as const;

export default function VolunteerForm({ whatsappChat, whatsappGroup }: { whatsappChat: string; whatsappGroup: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [msg, setMsg] = useState("");
  const [invalid, setInvalid] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = formRef.current!;
    const bad = [...f.querySelectorAll<HTMLInputElement>("[required]")].find((i) => !i.value.trim());
    if (bad) {
      setInvalid(bad.name);
      setMsg(`חסר ${bad.labels?.[0]?.textContent ?? "שדה"}. אפשר להשלים ולשלוח שוב`);
      bad.focus();
      return;
    }
    setInvalid(null);
    const data = new FormData(f);
    const kind = KINDS[(data.get("kind") as keyof typeof KINDS) ?? "holiday"];
    const lines = [
      "שלום, אשמח להצטרף למתנדבים של קבוצת שורשים",
      `שם: ${data.get("name")}`,
      `טלפון: ${data.get("phone")}`,
      data.get("email") ? `מייל: ${data.get("email")}` : "",
      `מה מתאים לי: ${kind}`,
    ].filter(Boolean);
    window.open(`${whatsappChat}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setMsg("פתחנו לכם וואטסאפ עם הפרטים. נשאר רק ללחוץ שליחה, ונחזור אליכם לפני החלוקה הבאה");
    f.reset();
  };

  return (
    <section className="vol on-dark" id="volunteer" aria-labelledby="h-vol">
      <div className="wrap">
        <div className="text">
          <h2 id="h-vol">יש מקום לעוד זוג ידיים</h2>
          <p>לא צריך ניסיון ולא צריך רכב. מספיקים כמה שעות לפני החג, ולפעמים חיוך אחד בדלת.</p>
          <ul className="ways">
            <li>
              <svg aria-hidden="true">
                <use href="#i-cal" />
              </svg>
              <div>
                <b>חלוקה בחג</b>
                <span>אריזה וחלוקה של שוברים וזרים, לפני ראש השנה ולפני פסח</span>
              </div>
            </li>
            <li>
              <svg aria-hidden="true">
                <use href="#i-hands" />
              </svg>
              <div>
                <b>התנדבות קבועה</b>
                <span>ליווי לאורך השנה, בתיאום עם מחלקת הרווחה</span>
              </div>
            </li>
          </ul>
        </div>

        <form ref={formRef} className="form" id="vol-form" noValidate onSubmit={onSubmit}>
          <h3>נשמח להכיר</h3>
          <p>נחזור אליכם לפני החלוקה הבאה</p>
          <div className="field">
            <label htmlFor="f-name">שם מלא</label>
            <input id="f-name" name="name" autoComplete="name" required aria-invalid={invalid === "name" || undefined} />
          </div>
          <div className="field">
            <label htmlFor="f-phone">טלפון</label>
            <input
              id="f-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              style={{ textAlign: "end" }}
              required
              aria-invalid={invalid === "phone" || undefined}
            />
          </div>
          <div className="field">
            <label htmlFor="f-mail">מייל</label>
            <input id="f-mail" name="email" type="email" autoComplete="email" dir="ltr" style={{ textAlign: "end" }} />
          </div>
          <div className="choice-row">
            <fieldset className="choice">
              <legend>מה מתאים לכם</legend>
              <div>
                <label>
                  <input type="radio" name="kind" value="holiday" defaultChecked />
                  <span>{KINDS.holiday}</span>
                </label>
                <label>
                  <input type="radio" name="kind" value="regular" />
                  <span>{KINDS.regular}</span>
                </label>
              </div>
            </fieldset>
            <button className="btn" type="submit">
              להצטרף למתנדבים
              <span className="ar">
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </button>
          </div>
          <p className="form-msg" role="status" aria-live="polite">
            {msg}
          </p>
          <p className="alt">
            מעדיפים וואטסאפ?{" "}
            <a href={whatsappGroup} target="_blank" rel="noopener">
              לקבוצת העדכונים השקטה
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
