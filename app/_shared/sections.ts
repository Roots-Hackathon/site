// רשימת החלקים של האתר - ממנה נבנים התפריט ודף הבית.
// כל צוות משנה רק את השורה שלו: שם החלק בתפריט והכתובת שלו.
// (אם צוות משנה את שם התיקייה שלו, למשל מ-team-2 ל-about, מעדכנים כאן את href.)

export type Section = {
  team: 1 | 2 | 3 | 4;
  title: string; // השם שמופיע בתפריט
  href: string; // הכתובת בתוך האתר
};

export const sections: Section[] = [
  { team: 1, title: "החלק של צוות 1", href: "/team-1" },
  { team: 2, title: "החלק של צוות 2", href: "/team-2" },
  { team: 3, title: "החלק של צוות 3", href: "/team-3" },
  { team: 4, title: "החלק של צוות 4", href: "/team-4" },
];

// שם האתר, מופיע בתפריט. נקבע יחד בבוקר.
export const siteName = "שם האתר";
