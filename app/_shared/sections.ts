// רשימת החלקים של האתר - ממנה נבנים התפריט ודף הבית.
// כל צוות משנה רק את השורה שלו: שם החלק בתפריט והכתובת שלו.
// הכתובות היפות (/about וכו') מופנות לתיקיות הצוותים ב-next.config.ts. התיקיות נשארות team-1 עד team-4.

export type Section = {
  team: 1 | 2 | 3 | 4;
  title: string; // השם שמופיע בתפריט
  href: string; // הכתובת בתוך האתר
};

export const sections: Section[] = [
  { team: 1, title: "אודות", href: "/about" },
  { team: 2, title: "תרומה", href: "/donate" },
  { team: 3, title: "התנדבות וקשר", href: "/volunteer" },
  { team: 4, title: "גלריה ותקשורת", href: "/gallery" },
];

// שם האתר, מופיע בתפריט. נקבע יחד בבוקר.
export const siteName = "שם האתר";
