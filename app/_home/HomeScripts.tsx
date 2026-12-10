"use client";
// מריץ את הסקריפטים של דף הבית (הופעה בגלילה, חותמת, תפריט בטלפון, סרט האינסטגרם).
// כשעוברים לעמוד אחר, מחזיר את <html> למצב שהיה, כדי לא להשפיע על החלקים של הצוותים.
import { useEffect } from "react";
import { headScripts, bodyScripts } from "./content";

const run = (code: string) => {
  const s = document.createElement("script");
  s.textContent = code;
  document.body.appendChild(s);
  s.remove();
};

// המחלקות שהעמוד מוסיף ל-<html> ומוריד כשיוצאים ממנו
const OURS = ["shr-on", "js", "fx2", "gx1", "cx", "h21", "f8", "tx1", "tx2"];

export default function HomeScripts() {
  useEffect(() => {
    const root = document.documentElement;
    const page = document.getElementById("shr-home");
    // המחלקות על <html> בכל פעם שהעמוד מוצג; הסקריפטים של התוכן רק פעם אחת לכל עותק של העמוד
    headScripts.forEach(run);
    if (page && !page.dataset.init) {
      page.dataset.init = "1";
      bodyScripts.forEach(run);
    }
    return () => {
      root.classList.remove(...OURS);
      delete root.dataset.v;
      root.style.removeProperty("--zl");
    };
  }, []);
  return null;
}
