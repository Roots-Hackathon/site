"use client";
// שבירת שורות בעברית, בכל העמודים: מילים שהולכות יחד לא נפרדות בסוף שורה.
// מילה קצרה (כל, של, את, עם...) נשארת צמודה למילה שאחריה, מספר נשאר צמוד למילה שלידו
// ("100% מהתרומה", "סעיף 46"), מקף נשאר עם המילה שלפניו, וצירופים קבועים ("שני עשורים", "ניצולי שואה") לא נשברים.
// עובד על הטקסט שכבר בעמוד, כך שזה תופס גם טקסט מהפאנל וגם טקסט שכתוב בקוד של הצוותים.
// במצב עריכה בפאנל (?edit) לא נוגע בכלום.
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const NB = "\u00A0";
// מילים קצרות שנשארות צמודות למילה שאחריהן
const SHORT = [
  "כל", "בכל", "לכל", "מכל", "של", "את", "עם", "על", "לא", "גם", "אם", "או", "כי",
  "זה", "זו", "מה", "יש", "אין", "עד", "אל", "כך", "רק", "אך", "בו", "בה", "לו", "לה",
  "כמו", "בין", "אחרי", "לפני", "שני", "שתי",
];
// צירופים שלא נשברים באמצע
const PHRASES = [
  "שני עשורים", "ניצולי שואה", "שורדי שואה", "ראש השנה", "תל אביב", "קבוצת שורשים",
  "זר פרחים", "שובר מזון", "תווי חג", "מס הכנסה", "חד פעמית", "Google Pay", "Apple Pay",
];

const shortRe = new RegExp(`(?<=^|[\\s(״"'])(${SHORT.join("|")}) (?=\\S)`, "g");
const numAfterRe = /(\S*\d[\d%,.]*) (?=[\u0590-\u05FF])/g; // "100% מהתרומה", "26 שנים"
const numBeforeRe = /([\u0590-\u05FF"״']+) (?=[\d][\d%,.-]*)/g; // "סעיף 46", "ע"ר 580463321"
const phraseRes = PHRASES.map((p) => [new RegExp(p, "g"), p.replace(/ /g, NB)] as const);

function fix(s: string) {
  let t = s;
  for (const [re, to] of phraseRes) t = t.replace(re, to);
  t = t.replace(shortRe, (_m, w) => `${w}${NB}`);
  t = t.replace(numAfterRe, `$1${NB}`).replace(numBeforeRe, `$1${NB}`);
  t = t.replace(/ - /g, `${NB}- `); // מקף נשאר בסוף השורה עם המילה שלפניו, לא פותח שורה חדשה
  return t;
}

const SKIP = "script,style,textarea,input,select,option,code,pre,svg,[contenteditable],[data-nowrap-fix]";

function run(root: ParentNode) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) =>
      !n.nodeValue || !/\s/.test(n.nodeValue) || n.parentElement?.closest(SKIP)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const n of nodes) {
    const v = n.nodeValue!;
    const t = fix(v);
    if (t !== v) n.nodeValue = t;
  }
}

export default function HebrewWrap() {
  const path = usePathname();
  useEffect(() => {
    if (new URLSearchParams(location.search).has("edit") || path.startsWith("/admin")) return;
    // אחרי שהעמוד סיים להיטען (ושל React סיים לחבר אותו), ועוד פעם קצרה אחרי לטקסט שנטען מאוחר
    const t1 = setTimeout(() => run(document.body), 60);
    const t2 = setTimeout(() => run(document.body), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [path]);
  return null;
}
