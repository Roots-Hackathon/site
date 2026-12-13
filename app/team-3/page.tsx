// התנדבות ויצירת קשר. שייך לצוות 3 (צוות התנדבות וקשר). כל מה שבתיקייה team-3 שייך לצוות 3 בלבד.
// קומפוננטות של הצוות: app/team-3/_components · תמונות: public/team-3
// הכתובת באתר: /volunteer (גם "התנדבות" וגם "יצירת קשר" בתפריט מובילים לכאן)
//
// חלק יצירת הקשר: app/team-3/_components/Contact.tsx (נבנה בתיאום עם האחראית על יצירת קשר).
// טופס ההתנדבות של צוות 3 יכול להיכנס כאן, לפני או אחרי <Contact />.
// הטקסטים בעמוד: content/pages/volunteer.json (נערכים בפאנל הניהול). ה-metadata נשאר כאן.

import type { Metadata } from "next";
import Contact from "./_components/Contact";

export const metadata: Metadata = {
  title: "יצירת קשר - קבוצת שורשים",
  description:
    "יצירת קשר עם קבוצת שורשים: מייל, טלפון, וואטסאפ וקבוצת העדכונים השקטה לקראת ראש השנה ופסח.",
};

export default function VolunteerPage() {
  return <Contact />;
}
