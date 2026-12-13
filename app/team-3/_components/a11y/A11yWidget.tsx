"use client";
// כפתור הנגישות וחלון ההגדרות, בכל עמודי האתר. שייך לצוות 3.
// החלון הוא <dialog> של הדפדפן: הפוקוס נשאר בתוכו, Esc סוגר, והפוקוס חוזר לכפתור.
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { DEFAULTS, SWITCHES, read, save, subscribe, type A11ySettings, type A11ySwitch, type TextSize } from "./settings";
import "./a11y.css";

export const OPEN_EVENT = "shorashim:open-a11y";

const SIZES: readonly TextSize[] = [0, 1, 2];
const SIZE_NAME = ["רגיל", "גדול", "גדול מאוד"] as const;
const SWITCH_TEXT: Record<A11ySwitch, { title: string; note: string }> = {
  hc: { title: "ניגודיות גבוהה", note: "שחור על לבן, בלי גוונים" },
  still: { title: "עצירת אנימציות", note: "שום דבר לא זז בעמוד" },
  links: { title: "הדגשת קישורים", note: "קו מתחת לקישורים ומסגרת לכפתורים" },
  font: { title: "גופן קריא", note: "גופן פשוט בכל האתר" },
  lines: { title: "ריווח טקסט", note: "יותר אוויר בין שורות ומילים" },
};

const getServer = () => DEFAULTS;

export default function A11yWidget() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);
  const settings = useSyncExternalStore(subscribe, read, getServer);
  const [open, setOpen] = useState(false);
  const [said, setSaid] = useState("");
  const active = settings.size > 0 || SWITCHES.some((k) => settings[k]);

  const show = () => {
    if (dialog.current?.open) return;
    setSaid("");
    dialog.current?.showModal();
    setOpen(true);
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    addEventListener(OPEN_EVENT, show);
    return () => removeEventListener(OPEN_EVENT, show);
  }, []);

  const change = (next: A11ySettings, text: string) => {
    save(next);
    setSaid(text);
  };

  // סגירה בלחיצה מחוץ לחלון, גם בספארי (שעוד לא תומך ב-closedby)
  const isOutside = (e: React.PointerEvent) => {
    const r = dialog.current!.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  return (
    <div className="a11y-w">
      <button
        type="button"
        className="a11y-btn"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={active ? "הגדרות נגישות, יש הגדרות פעילות" : "הגדרות נגישות"}
        onClick={(e) => {
          e.currentTarget.focus(); // ספארי לא ממקד כפתור בלחיצה, ואז הפוקוס לא היה חוזר אליו בסגירה
          show();
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2.2" />
          <path d="M4 8.2l8 1.6 8-1.6.5 2-6 1.4v3.2l2.6 6.6-2 .8L12 15.4l-3.1 6.8-2-.8 2.6-6.6v-3.2l-6-1.4z" />
        </svg>
        {active && <i className="a11y-dot" aria-hidden="true" />}
      </button>

      <dialog
        ref={dialog}
        className="a11y-dlg"
        aria-labelledby="a11y-title"
        onClose={() => setOpen(false)}
        onPointerDown={(e) => {
          pressedOutside.current = isOutside(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutside.current && isOutside(e)) close();
        }}
      >
        <div className="a11y-head">
          <h2 id="a11y-title">נגישות</h2>
          <button type="button" className="a11y-x" aria-label="סגירה" onClick={close}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
          </button>
        </div>

        <div className="a11y-body">
          <fieldset className="a11y-sizes">
            <legend>גודל טקסט</legend>
            <div>
              {SIZES.map((n) => (
                <label key={n}>
                  <input
                    type="radio"
                    name="a11y-size"
                    aria-label={SIZE_NAME[n]}
                    checked={settings.size === n}
                    onChange={() => change({ ...settings, size: n }, `גודל טקסט: ${SIZE_NAME[n]}`)}
                  />
                  <span aria-hidden="true">א</span>
                </label>
              ))}
            </div>
          </fieldset>

          {SWITCHES.map((k) => (
            <label key={k} className="a11y-row">
              <span className="a11y-txt">
                <b>{SWITCH_TEXT[k].title}</b>
                <small>{SWITCH_TEXT[k].note}</small>
              </span>
              <input
                type="checkbox"
                role="switch"
                checked={settings[k]}
                onChange={(e) => change({ ...settings, [k]: e.currentTarget.checked }, "")}
              />
              <span className="a11y-sw" aria-hidden="true" />
            </label>
          ))}

          <div className="a11y-foot">
            <button type="button" className="a11y-reset" onClick={() => change(DEFAULTS, "כל ההגדרות חזרו לרגיל")}>
              איפוס
            </button>
            <Link href="/accessibility" onClick={close}>
              הצהרת נגישות
            </Link>
          </div>
          <p className="a11y-sr" role="status">
            {said}
          </p>
        </div>
      </dialog>
    </div>
  );
}
