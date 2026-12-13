// טקסטים של עמודים שהעמותה עורכת בפאנל הניהול, ישירות על העמוד (לשונית "עמודים" בפאנל).
// הקבצים: content/pages/<עמוד>.json. כל שדה:
//   label - השם שמופיע בפאנל, text - מה שמוצג באתר, max - אורך מקסימלי, group - שם הסקשן (לסידור הרשימה בפאנל).
//
// איך מחברים עמוד:
//   import data from "@/content/pages/about.json";
//   import { pageText } from "@/app/_shared/editable";
//   const { t, e } = pageText("about", data);
//   <h1 {...e("title")}>{t("title")}</h1>
//   <Image alt={t("hero_alt")} {...e("hero_alt", "alt")} ... />     ← טקסט בתוך תכונה (alt, aria-label)
// t מחזיר את הטקסט, e מסמן את האלמנט כניתן לעריכה. האלמנט המסומן צריך להכיל רק את הטקסט הזה,
// בלי תגיות אחרות בתוכו. אחרת עוטפים את הטקסט ב-<span {...e("key")}>.
// בעמוד שמחובר מוסיפים גם <EditBridge /> (מ-app/_shared/EditBridge), שמפעיל את מצב העריכה רק בתוך הפאנל.
//
// חשוב: בעמוד מחובר לא כותבים טקסט בתוך הקוד. מתקנים טקסט בקובץ ה-JSON (או בפאנל),
// ושדה חדש מוסיפים לקובץ ה-JSON. אחרת התיקון לא יופיע בפאנל. בדיקה: node leads/scripts/check-page-texts.mjs

export type PageField = { label: string; text: string; max?: number; group?: string };
export type PageFile = { page: string; fields: Record<string, PageField> };

export function pageText(slug: string, data: PageFile) {
  const fields = data.fields;
  return {
    t: (key: string) => {
      const f = fields[key];
      if (!f && process.env.NODE_ENV !== "production") console.warn(`[editable] חסר שדה "${key}" ב-content/pages/${slug}.json`);
      return f?.text ?? "";
    },
    e: (key: string, attr?: string): Record<string, string> =>
      attr ? { "data-edit": `${slug}:${key}`, "data-edit-attr": attr } : { "data-edit": `${slug}:${key}` },
  };
}
