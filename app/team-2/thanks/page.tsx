// תודה רבה!. שייך לצוות 2 (צוות תרומה). כל מה שבתיקייה team-2 שייך לצוות 2 בלבד.
// קומפוננטות של הצוות: app/team-2/_components · תמונות: public/team-2
// הכתובת באתר: /thanks
// מגיעים לכאן אחרי תרומה (כתובת החזרה שמוגדרת ב-PayPlus) ואחרי שליחת טופס התנדבות (צוות 3).
import type { Metadata } from "next";
import Link from "next/link";
import "../_components/donate.css";
import Arrow from "../_components/Arrow";

export const metadata: Metadata = {
  title: "תודה · קבוצת שורשים",
  description: "תודה שהצטרפתם לקבוצת שורשים.",
};

export default function ThanksPage() {
  return (
    <main className="dn dn-doc dn-thanks" id="main">
      <div className="dn-wrap">
        <div className="panel">
          <h1>
            תודה רבה! <em>זה כבר בדרך לשולחן החג</em>
          </h1>
          <p>
            בזכותכם עוד בית בתל אביב-יפו יקבל לחג שובר וזר פרחים, וידע שמישהו זוכר אותו. אם תרמתם, הקבלה עם אישור סעיף 46 תישלח אליכם.
          </p>
          <div className="actions">
            <a className="dn-btn" href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener">
              <span>לראות את החלוקות באינסטגרם</span>
              <span className="dn-ar">
                <Arrow />
              </span>
            </a>
            <Link className="dn-btn dn-btn--ghost" href="/">
              חזרה לדף הבית
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
