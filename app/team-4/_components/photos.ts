// התמונות של הגלריה. כדי להוסיף תמונה: שמים קובץ ב-public/team-4 ומוסיפים כאן שורה.
// המקור: "חומרים חדשים/תמונות" בריפו, הוקטנו ל-WebP (עד 1600 פיקסל).
// הקרדיט לפי סימן המים של הצלם על התמונה, כמו שהעמותה ביקשה. בלי סימן מים - בלי קרדיט.

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string; // תיאור לקוראי מסך ולגוגל
  caption: string; // תגית קצרה על התמונה
  credit?: string;
};

const LIZZY = "Lizzy Shaanan";
const EYAL = "Eyal Yasski-Weiss";
const TSUR = "Tsur Richter-Levin";
const RON = "J. Ron";

export const photos: Photo[] = [
  { src: "/team-4/new-14.webp", width: 960, height: 660, credit: LIZZY, caption: "ורדים לחג", alt: "מתנדב מנשק קשישה על הלחי ומגיש לה זר ורדים" },
  { src: "/team-4/new-35.webp", width: 1067, height: 1600, caption: "שובר וזר", alt: "זרי ורדים צהובים ושובר מתנה לחג, מוכנים לחלוקה" },
  { src: "/team-4/new-136.webp", width: 1600, height: 1066, credit: TSUR, caption: "אורזים", alt: "מתנדבים אורזים חבילות מזון באולם גדול" },
  { src: "/team-4/new-124.webp", width: 960, height: 639, credit: EYAL, caption: "חיבוק", alt: "חיבוק חם בסלון של קשישה" },
  { src: "/team-4/new-16.webp", width: 1600, height: 1066, credit: LIZZY, caption: "המתנדבות", alt: "ארבע מתנדבות בחולצות קבוצת שורשים מחזיקות פרחים לפני החלוקה" },
  { src: "/team-4/gallery-17.webp", width: 1600, height: 1066, credit: LIZZY, caption: "ביקור בית", alt: "מתנדבת מגישה עציץ ושובר לחג לקשישה בביתה" },
  { src: "/team-4/new-181.webp", width: 1600, height: 1060, credit: "Tomer Jacobson", caption: "לניצולי השואה", alt: "ארגזי מזון מסודרים לחלוקה, עם שלט לניצולי שואה" },
  { src: "/team-4/new-89.webp", width: 900, height: 600, credit: EYAL, caption: "פרחים הביתה", alt: "מתנדב מגיש זר פרחים לקשיש בביתו" },
  { src: "/team-4/new-125.webp", width: 960, height: 639, credit: EYAL, caption: "אחרי האריזה", alt: "חיילים משטחים ארגזים ריקים אחרי יום אריזה" },
  { src: "/team-4/gallery-09.webp", width: 1600, height: 1200, credit: RON, caption: "שובר לחג", alt: "מתנדבת מוסרת שובר מזון לנהגת דרך חלון הרכב" },
  { src: "/team-4/new-95.webp", width: 960, height: 660, caption: "מפגש", alt: "מתנדבת מגישה זר פרחים לקשישה ומחייכת אליה" },
  { src: "/team-4/new-13.webp", width: 1600, height: 1066, credit: TSUR, caption: "לפני שמתחילים", alt: "קבוצת מתנדבים באולם, מול שורות של ארגזים ריקים" },
  { src: "/team-4/new-129.webp", width: 960, height: 640, credit: EYAL, caption: "עד הדלת", alt: "מתנדב מביא ארגז מזון אל תוך הבית" },
  { src: "/team-4/new-178.webp", width: 839, height: 1183, caption: "שמחת חג", alt: "קשיש מחייך ומקבל זר פרחים" },
  { src: "/team-4/new-98.webp", width: 1600, height: 1066, credit: "Idan Peled", caption: "המחסן", alt: "שורות ארוכות של ארגזי מזון ארוזים במחסן" },
  { src: "/team-4/new-12.webp", width: 1600, height: 1066, credit: TSUR, caption: "בפתח הבית", alt: "מתנדבת מחבקת ומנשקת קשישה בפתח ביתה" },
  { src: "/team-4/new-99.webp", width: 1024, height: 683, credit: LIZZY, caption: "מעמיסים", alt: "מתנדבים מעמיסים ארגז מזון לרכב" },
  { src: "/team-4/gallery-21.webp", width: 1600, height: 1066, credit: LIZZY, caption: "ריח של חג", alt: "קשישה מריחה את העציץ שקיבלה מהמתנדבים" },
  { src: "/team-4/new-127.webp", width: 960, height: 639, credit: EYAL, caption: "ביחד", alt: "שוטרים ומתנדבים חוגגים בסוף יום אריזה" },
  { src: "/team-4/new-180.webp", width: 1600, height: 1066, credit: "Ronen Dvash", caption: "ביקור", alt: "מתנדבים מבקרים קשישה בביתה ומביאים לה פרחים" },
  { src: "/team-4/new-21.webp", width: 1600, height: 1066, credit: LIZZY, caption: "חלוקה ברכב", alt: "מתנדבת מדברת עם נהגת דרך חלון הרכב בזמן החלוקה" },
  { src: "/team-4/new-126.webp", width: 960, height: 639, credit: EYAL, caption: "תודה", alt: "חיבוק בפתח הבית, עם זר ורדים ביד" },
  { src: "/team-4/new-131.webp", width: 960, height: 639, credit: EYAL, caption: "בסלון", alt: "מתנדבות בביקור בית בסלון של משפחה" },
  { src: "/team-4/gallery-30.webp", width: 1600, height: 1066, credit: LIZZY, caption: "צמחים לחג", alt: "מתנדב מסדר מגשי צמחים ליד הרכב לפני החלוקה" },
];
