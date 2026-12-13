// הטקסטים של עמוד "הצטרפו אלינו". נמצאים ב-content/pages/join.json, והעמותה עורכת אותם בפאנל הניהול (עמודים → עמוד הצטרפו אלינו).
// מתקנים טקסט בקובץ ה-JSON ולא כאן. שדה חדש מוסיפים לקובץ ה-JSON.
import { pageText } from "@/app/_shared/editable";
import join from "@/content/pages/join.json";

export const { t, e } = pageText("join", join);
