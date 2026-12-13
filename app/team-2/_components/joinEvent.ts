// פרטי החלוקה הקרובה, לעמוד "הצטרפו אלינו".
// החג, התאריך, השעות והאזור נמצאים ב-content/pages/join.json (event_holiday, event_date, event_time, event_area),
// והעמותה מעדכנת אותם בפאנל הניהול לפני כל חג. שעות ההגעה וקבוצת הוואטסאפ מעדכנים כאן.
import { t } from "./joinText";

export const JOIN_EVENT = {
  holiday: t("event_holiday"),
  dateLabel: t("event_date"),
  timeLabel: t("event_time"),
  area: t("event_area"),
  arrivalTimes: ["8:00", "8:30"],
  // קבוצת הוואטסאפ השקטה: עדכונים על החלוקה הקרובה בלבד
  whatsappGroup: "https://chat.whatsapp.com/BedJ6eY4lPM7H5g1NNrLNc",
};

export const JOIN_URL = "https://roots-hackathon.vercel.app/join";
