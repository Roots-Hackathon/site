// הטקסטים של עמוד אודות. נמצאים ב-content/pages/about.json, והעמותה עורכת אותם בפאנל הניהול (עמודים → אודות).
// מתקנים טקסט בקובץ ה-JSON, לא בקוד. t("key") = הטקסט, e("key") = סימון לעריכה בפאנל.
import { pageText } from "@/app/_shared/editable";
import data from "@/content/pages/about.json";

export const { t, e } = pageText("about", data);
