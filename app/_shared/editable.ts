// טקסטים של עמודים שהעמותה עורכת בפאנל הניהול, ישירות על העמוד ("עמודים" בפאנל).
// הקבצים: content/pages/<עמוד>.json. כל שדה: label (השם בפאנל), text (מה שמוצג), max (אורך מקסימלי).
//
// איך מחברים עמוד:
//   const { t, e } = pageText("404");
//   <h1 {...e("title")}>{t("title")}</h1>
// t מחזיר את הטקסט, e מסמן את האלמנט כניתן לעריכה. האלמנט המסומן צריך להכיל רק את הטקסט הזה
// (בלי אייקונים או תגיות אחרות בתוכו), אחרת עוטפים את הטקסט ב-<span {...e("key")}>.
// בעמוד שמחובר מוסיפים גם <EditBridge /> (מ-app/_shared/EditBridge), שמפעיל את מצב העריכה רק בתוך הפאנל.
// שדה חדש מוסיפים לקובץ ה-JSON, ואז הוא מופיע בפאנל לבד.
import p404 from "../../content/pages/404.json";

type PageFile = {
  page: string;
  fields: Record<string, { label: string; text: string; max?: number }>;
};

const PAGES = {
  "404": p404 as PageFile,
} as const;

export type PageSlug = keyof typeof PAGES;

export function pageText(page: PageSlug) {
  const fields = PAGES[page].fields;
  return {
    t: (key: string) => fields[key]?.text ?? "",
    e: (key: string) => ({ "data-edit": `${page}:${key}` }),
  };
}
