"use client";
// מריץ את הסקריפטים של דף הבית (הופעה בגלילה, חותמת, תפריט בטלפון, סרט האינסטגרם).
// המחלקות על <html> וההדר/הפוטר משותפים לכל האתר (app/layout.tsx), ולכן נשארים גם בעמודים אחרים.
import { useEffect } from "react";
import { bodyScripts } from "./content";

const run = (code: string) => {
  const s = document.createElement("script");
  s.textContent = code;
  document.body.appendChild(s);
  s.remove();
};

export default function HomeScripts() {
  useEffect(() => {
    const page = document.getElementById("shr-home");
    // הסקריפטים של התוכן רק פעם אחת לכל עותק של העמוד
    if (page && !page.dataset.init) {
      page.dataset.init = "1";
      bodyScripts.forEach(run);
    }
  }, []);
  return null;
}
