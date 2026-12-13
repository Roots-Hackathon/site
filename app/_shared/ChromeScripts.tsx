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

    if (bg && mn) {
      bg.addEventListener("click", () => {
        const o = mn.classList.toggle("open");
        bg.setAttribute("aria-expanded", String(o));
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
