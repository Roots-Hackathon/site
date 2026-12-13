"use client";
// טופס "נשמח להכיר", אותו טופס כמו בדף הבית (העיצוב: .vol / .form / .field / .choice / .btn ב-app/_shared/chrome.ts).
// ההבדל: כאן הטופס באמת שולח. אין שרת, אז בלחיצה נפתח וואטסאפ עם הפרטים כבר כתובים, ונשאר רק ללחוץ "שליחה".
// מספר הוואטסאפ וקישור הקבוצה מגיעים מ-content/site.json.
// הטקסטים (כולל ההודעות וההודעה שנפתחת בוואטסאפ): content/pages/volunteer.json. העמותה עורכת אותם בפאנל הניהול.

import { useRef, useState } from "react";
import { pageText } from "@/app/_shared/editable";
import data from "@/content/pages/volunteer.json";

const { t, e } = pageText("volunteer", data);
const KINDS = { holiday: t("kind_holiday"), regular: t("kind_regular") } as const;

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
      setMsg(t("msg_missing").replace("{שדה}", bad.labels?.[0]?.textContent ?? t("msg_missing_field")));
      bad.focus();
      return;
    }
    setInvalid(null);
    const data = new FormData(f);
    const kind = KINDS[(data.get("kind") as keyof typeof KINDS) ?? "holiday"];
    const lines = [
      t("wa_intro"),
      `${t("wa_name")}: ${data.get("name")}`,
      `${t("wa_phone")}: ${data.get("phone")}`,
      data.get("email") ? `${t("wa_email")}: ${data.get("email")}` : "",
      `${t("wa_kind")}: ${kind}`,
    ].filter(Boolean);
    window.open(`${whatsappChat}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setMsg(t("msg_sent"));
    f.reset();
  };

  return (
    <section className="vol on-dark" id="volunteer" aria-labelledby="h-vol">
      <div className="wrap">
        <div className="text">
          <h2 id="h-vol" {...e("vol_title")}>
            {t("vol_title")}
          </h2>
          <p {...e("vol_text")}>{t("vol_text")}</p>
          <ul className="ways">
            <li>
              <svg aria-hidden="true">
                <use href="#i-cal" />
              </svg>
              <div>
                <b {...e("kind_holiday")}>{t("kind_holiday")}</b>
                <span {...e("kind_holiday_text")}>{t("kind_holiday_text")}</span>
              </div>
            </li>
            <li>
              <svg aria-hidden="true">
                <use href="#i-hands" />
              </svg>
              <div>
                <b {...e("kind_regular")}>{t("kind_regular")}</b>
                <span {...e("kind_regular_text")}>{t("kind_regular_text")}</span>
              </div>
            </li>
          </ul>
        </div>

        <form ref={formRef} className="form" id="vol-form" noValidate onSubmit={onSubmit}>
          <h3 {...e("form_title")}>{t("form_title")}</h3>
          <p {...e("form_sub")}>{t("form_sub")}</p>
          <div className="field">
            <label htmlFor="f-name" {...e("label_name")}>
              {t("label_name")}
            </label>
            <input id="f-name" name="name" autoComplete="name" required aria-invalid={invalid === "name" || undefined} />
          </div>
          <div className="field">
            <label htmlFor="f-phone" {...e("label_phone")}>
              {t("label_phone")}
            </label>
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
            <label htmlFor="f-mail" {...e("label_email")}>
              {t("label_email")}
            </label>
            <input id="f-mail" name="email" type="email" autoComplete="email" dir="ltr" style={{ textAlign: "end" }} />
          </div>
          <div className="choice-row">
            <fieldset className="choice">
              <legend {...e("label_kind")}>{t("label_kind")}</legend>
              <div>
                <label>
                  <input type="radio" name="kind" value="holiday" defaultChecked />
                  <span {...e("kind_holiday")}>{KINDS.holiday}</span>
                </label>
                <label>
                  <input type="radio" name="kind" value="regular" />
                  <span {...e("kind_regular")}>{KINDS.regular}</span>
                </label>
              </div>
            </fieldset>
            <button className="btn" type="submit">
              <span {...e("submit")}>{t("submit")}</span>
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
            <span {...e("alt_prefer")}>{t("alt_prefer")}</span>{" "}
            <a href={whatsappGroup} target="_blank" rel="noopener" {...e("alt_link")}>
              {t("alt_link")}
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
