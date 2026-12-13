// הגדרות הנגישות של המבקר: מה נשמר, ואילו מחלקות זה שם על <html>.
// העיצוב של כל מחלקה נמצא ב-a11y.css.

export type TextSize = 0 | 1 | 2;

export type A11ySettings = {
  size: TextSize;
  hc: boolean; // ניגודיות גבוהה
  still: boolean; // עצירת אנימציות
  links: boolean; // הדגשת קישורים
  font: boolean; // גופן קריא
  lines: boolean; // ריווח שורות
};

export type A11ySwitch = Exclude<keyof A11ySettings, "size">;

const KEY = "shorashim-a11y";
export const SWITCHES: readonly A11ySwitch[] = ["hc", "still", "links", "font", "lines"];
export const DEFAULTS: A11ySettings = { size: 0, hc: false, still: false, links: false, font: false, lines: false };

function normalize(raw: unknown): A11ySettings {
  const s = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return {
    size: s.size === 1 || s.size === 2 ? s.size : 0,
    hc: !!s.hc,
    still: !!s.still,
    links: !!s.links,
    font: !!s.font,
    lines: !!s.lines,
  };
}

// רץ לפני שהעמוד מוצג, כדי שההגדרות השמורות לא יהבהבו. אותו היגיון כמו apply().
export const prepaint =
  `(function(){try{var c=document.documentElement.classList,s=JSON.parse(localStorage.getItem("${KEY}"))||{};` +
  `if(s.size===1||s.size===2)c.add("a11y-size-"+s.size);` +
  `${JSON.stringify(SWITCHES)}.forEach(function(k){if(s[k])c.add("a11y-"+k)})}catch(e){}})()`;

function apply(s: A11ySettings) {
  const c = document.documentElement.classList;
  c.toggle("a11y-size-1", s.size === 1);
  c.toggle("a11y-size-2", s.size === 2);
  for (const k of SWITCHES) c.toggle(`a11y-${k}`, s[k]);
}

let current: A11ySettings | null = null;
const listeners = new Set<() => void>();

export function read(): A11ySettings {
  if (!current) {
    try {
      current = normalize(JSON.parse(localStorage.getItem(KEY) ?? "null"));
    } catch {
      current = DEFAULTS;
    }
  }
  return current;
}

export function save(next: A11ySettings) {
  current = next;
  apply(next);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // האחסון חסום בדפדפן: ההגדרות תקפות עד סוף הביקור
  }
  listeners.forEach((fn) => fn());
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
