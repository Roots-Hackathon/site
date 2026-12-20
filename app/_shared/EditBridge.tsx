"use client";
// מצב העריכה של עמוד בתוך פאנל הניהול. לא עושה כלום באתר הרגיל.
// פועל רק כשהעמוד פתוח בתוך מסגרת (iframe) עם ?edit בכתובת, ורק אחרי שהפאנל, מכתובת מאושרת, פנה אליו.
// הוא לא שומר כלום: רק מדווח לפאנל מה שונה, והפאנל (מאחורי התחברות) שומר.
import { useEffect } from "react";

// כתובות הפאנל. כשהפאנל עולה לכתובת קבועה, מוסיפים אותה כאן.
const PANEL_ORIGINS = [
  "http://127.0.0.1:8787",
  "http://localhost:8787",
  "http://127.0.0.1:8790",
  "https://shorashim-leads.shorashim.workers.dev", // הפאנל באוויר, בחשבון של העמותה
  "https://shorashim-site.shorashim.workers.dev", // הפאנל בכתובת האתר/admin. עוברים לדומיין? מוסיפים כאן
];

const P = "shorashim-edit:";

export default function EditBridge() {
  useEffect(() => {
    if (
      window.parent === window ||
      !new URLSearchParams(location.search).has("edit")
    )
      return;

    let panel: string | null = null;
    const items = () => [
      ...document.querySelectorAll<HTMLElement>("[data-edit]"),
    ];
    const send = (msg: object) =>
      panel && window.parent.postMessage(msg, panel);

    function start() {
      document.documentElement.classList.add("is-editing");
      const style = document.createElement("style");
      style.textContent = `
        .is-editing [data-edit] { outline: 1.5px dashed rgba(163, 51, 95, .45); outline-offset: 3px; border-radius: 3px; cursor: text; }
        .is-editing [data-edit]:hover { outline-color: #A3335F; background: rgba(163, 51, 95, .07); }
        .is-editing [data-edit]:focus { outline: 2.5px solid #A3335F; background: rgba(255, 255, 255, .12); }
        .is-editing a, .is-editing button { cursor: default; }`;
      document.head.append(style);

      // טקסט רגיל: עורכים במקום. טקסט בתוך תכונה (alt, aria-label) או בתוך SVG: לחיצה מסמנת אותו ברשימה בפאנל
      const prepare = (el: HTMLElement) => {
        if (el.dataset.editReady) return;
        el.dataset.editReady = "1";
        if (el.dataset.editAttr || el instanceof SVGElement) return;
        try {
          el.contentEditable = "plaintext-only";
        } catch {
          el.contentEditable = "true";
        }
        el.spellcheck = true;
        el.setAttribute("role", "textbox");
        el.setAttribute("aria-label", "טקסט לעריכה");
      };
      items().forEach(prepare);
      // רכיבים שנפתחים אחר כך (תפריט, שאלות ותשובות)
      new MutationObserver(() => items().forEach(prepare)).observe(document.body, { childList: true, subtree: true });

      // בזמן עריכה הקישורים, הכפתורים והטפסים לא עושים כלום
      const block = (ev: Event) => {
        const t = ev.target as HTMLElement | null;
        if (t?.closest("a, button, form")) ev.preventDefault();
        const el = t?.closest?.<HTMLElement>("[data-edit]");
        if (el && (el.dataset.editAttr || el instanceof SVGElement)) send({ type: P + "select", key: el.dataset.edit });
      };
      window.addEventListener("click", block, true);
      window.addEventListener("submit", (ev) => ev.preventDefault(), true);

      document.addEventListener("keydown", (ev) => {
        const el = (ev.target as HTMLElement).closest?.("[data-edit]");
        if (el && ev.key === "Enter") ev.preventDefault(); // שורה אחת בכל שדה
      });
      document.addEventListener("input", (ev) => {
        const el = (ev.target as HTMLElement).closest?.<HTMLElement>(
          "[data-edit]",
        );
        if (el)
          send({
            type: P + "change",
            key: el.dataset.edit,
            value: (el.textContent || "").replace(/\s+/g, " "),
          });
      });
      document.addEventListener("focusin", (ev) => {
        const el = (ev.target as HTMLElement).closest?.<HTMLElement>(
          "[data-edit]",
        );
        if (el) send({ type: P + "select", key: el.dataset.edit });
      });
      // הדבקה: רק טקסט
      document.addEventListener("paste", (ev) => {
        const el = (ev.target as HTMLElement).closest?.("[data-edit]");
        if (!el) return;
        ev.preventDefault();
        const text = (ev.clipboardData?.getData("text/plain") || "").replace(
          /\s+/g,
          " ",
        );
        document.execCommand("insertText", false, text);
      });
    }

    function onMessage(ev: MessageEvent) {
      if (ev.source !== window.parent || !PANEL_ORIGINS.includes(ev.origin))
        return;
      const d = ev.data;
      if (!d || typeof d.type !== "string" || !d.type.startsWith(P)) return;

      if (d.type === P + "hello" && !panel) {
        panel = ev.origin;
        start();
        send({ type: P + "ready", keys: items().map((el) => el.dataset.edit) });
      }
      if (
        d.type === P + "apply" &&
        panel &&
        d.texts &&
        typeof d.texts === "object"
      ) {
        for (const el of items()) {
          const v = d.texts[el.dataset.edit as string];
          if (typeof v !== "string") continue;
          const attr = el.dataset.editAttr;
          if (attr) {
            if (el.getAttribute(attr) !== v) el.setAttribute(attr, v);
          } else if (
            // לא נוגעים בטקסט שמקלידים בו עכשיו (הסמן היה קופץ)
            !(el === document.activeElement && document.hasFocus()) &&
            el.textContent !== v
          )
            el.textContent = v;
        }
      }
      if (d.type === P + "focus" && panel) {
        const el = items().find((x) => x.dataset.edit === d.key);
        el?.scrollIntoView({ block: "center", behavior: "smooth" });
        el?.focus();
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return null;
}
