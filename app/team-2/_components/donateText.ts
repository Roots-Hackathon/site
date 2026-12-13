// הטקסטים של עמוד התרומה. נמצאים ב-content/pages/donate.json, והעמותה עורכת אותם בפאנל הניהול (עמודים → עמוד תרומה).
// מתקנים טקסט בקובץ ה-JSON ולא כאן. שדה חדש מוסיפים לקובץ ה-JSON.
import { pageText } from "@/app/_shared/editable";
import donate from "@/content/pages/donate.json";

export const { t, e } = pageText("donate", donate);
