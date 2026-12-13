-- לפיתוח מקומי בלבד: עותק של קבצי התוכן, כדי לבדוק עריכה בלי לגעת בריפו.
-- באתר החי הטבלה נשארת ריקה, והקבצים נשמרים ב-GitHub.
CREATE TABLE IF NOT EXISTS files (
  path    TEXT PRIMARY KEY,
  content TEXT NOT NULL,   -- base64
  sha     TEXT NOT NULL
);
