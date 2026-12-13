"use client";
// כפתור בתוך עמוד שפותח את חלון הנגישות (למשל בהצהרת הנגישות).
import { OPEN_EVENT } from "./A11yWidget";

export default function OpenA11yButton() {
  return (
    <button type="button" className="btn btn--ghost a11y-open" onClick={() => dispatchEvent(new Event(OPEN_EVENT))}>
      פתיחת הגדרות הנגישות
    </button>
  );
}
