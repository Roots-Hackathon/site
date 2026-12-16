// תודה רבה!. שייך לצוות 2 (צוות תרומה). כל מה שבתיקייה team-2 שייך לצוות 2 בלבד.
// קומפוננטות של הצוות: app/team-2/_components · תמונות: public/team-2
// הכתובת באתר: /thanks
// מגיעים לכאן אחרי תרומה (כתובת החזרה שמוגדרת ב-PayPlus) ואחרי שליחת טופס התנדבות (צוות 3).
// הטקסטים: content/pages/thanks.json (נערכים בפאנל הניהול).
import type { Metadata } from "next";
import Link from "next/link";
import "../_components/donate.css";
import Arrow from "../_components/Arrow";
import EditBridge from "@/app/_shared/EditBridge";
import { pageText } from "@/app/_shared/editable";
import thanks from "@/content/pages/thanks.json";

const { t, e } = pageText("thanks", thanks);

export const metadata: Metadata = {
  title: "תודה · קבוצת שורשים",
  description: "תודה שהצטרפתם לקבוצת שורשים.",
};

export default function ThanksPage() {
  return (
    <main className="dn dn-doc dn-thanks" id="main">
      <EditBridge />
      <div className="dn-wrap">
        <div className="panel">
          <span className="dn-blob pink" aria-hidden="true" />
          <span className="dn-blob sand" aria-hidden="true" />
          <span className="dn-blob mint" aria-hidden="true" />
          <h1>
            <span {...e("title")}>{t("title")}</span> <em {...e("title_accent")}>{t("title_accent")}</em>
          </h1>
          <p {...e("text")}>{t("text")}</p>
          <div className="actions">
            <a className="dn-btn" href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener">
              <span {...e("instagram_btn")}>{t("instagram_btn")}</span>
              <span className="dn-ar">
                <Arrow />
              </span>
            </a>
            <Link className="dn-btn dn-btn--ghost" href="/">
              <span {...e("home_btn")}>{t("home_btn")}</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
