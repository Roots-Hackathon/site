"use client";
// ההתנהגות של ההדר והפוטר בכל העמודים: קו מתחת להדר בגלילה, תפריט בטלפון, והפס התחתון בטלפון.
// שייך לצוות שאחראי על "המשותף" לפי TEAMS.md.
import { useEffect } from "react";

export default function ChromeScripts() {
  useEffect(() => {
    const hdr = document.querySelector<HTMLElement>(".hdr");
    const bar = document.getElementById("mbar");
    const bg = document.querySelector<HTMLButtonElement>(".burger");
    const mn = document.getElementById("mnav");
    if (!hdr || hdr.dataset.init) return;
    hdr.dataset.init = "1";

    // בדף הבית הפס התחתון מופיע אחרי ההירו; בשאר העמודים אחרי קצת גלילה
    const onScroll = () => {
      hdr.classList.toggle("scrolled", scrollY > 8);
      const hero = document.querySelector<HTMLElement>(".hero");
      bar?.classList.toggle("show", scrollY > (hero ? hero.offsetHeight * 0.6 : 300));
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // ההדר לוקח את הצבע של המסך שמתחתיו: רקע בהיר - הדר בהיר, רקע כהה - הדר כהה עם טקסט בהיר
    let tone = 0;
    const bgUnder = () => {
      const y = hdr.offsetHeight + 2;
      const els = document.elementsFromPoint(innerWidth / 2, y);
      const first = els.find((e) => !hdr.contains(e));
      // רק הרקע של המסך עצמו (section / footer), לא של תמונה או כרטיס בתוכו
      const start = first?.closest("section, footer, main") ?? null;
      for (let el: Element | null = start; el && el !== document.documentElement; el = el.parentElement) {
        const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
        if (m && (m[3] === undefined || Number(m[3]) > 0.5)) return m.slice(0, 3).map(Number);
      }
      return [246, 243, 238];
    };
    const paint = () => {
      tone = 0;
      if (mn?.classList.contains("open")) {
        hdr.classList.remove("hdr-dark");
        hdr.style.removeProperty("--hdr-bg");
        return;
      }
      const [r, g, b] = bgUnder();
      hdr.style.setProperty("--hdr-bg", `rgba(${r},${g},${b},.92)`);
      hdr.classList.toggle("hdr-dark", 0.2126 * r + 0.7152 * g + 0.0722 * b < 140);
    };
    const queue = () => {
      if (!tone) tone = requestAnimationFrame(paint);
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    paint();

    if (bg && mn) {
      bg.addEventListener("click", () => {
        const o = mn.classList.toggle("open");
        bg.setAttribute("aria-expanded", String(o));
        queue();
      });
      mn.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          mn.classList.remove("open");
          bg.setAttribute("aria-expanded", "false");
        }),
      );
    }
  }, []);
  return null;
}
