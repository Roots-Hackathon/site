// איך זה עובד: שלושה צעדים מההרשמה ועד הדלת, ובקשה לשתף
import Link from "next/link";
import Arrow from "./Arrow";
import ShareJoin from "./ShareJoin";

const steps = [
  { n: "1", h: "נרשמים כאן", p: "ממלאים את הטופס ובוחרים שעת הגעה. לוקח פחות מדקה." },
  { n: "2", h: "מקבלים הנחיות", p: "מספר ימים לפני החלוקה נשלח מייל עם המיקום המדויק וכל מה שצריך לדעת." },
  { n: "3", h: "יוצאים לדרך", p: "מגיעים בבוקר, אוספים את התווים והפרחים, ומביאים אותם עד הדלת. עם חיוך." },
];

export default function JoinSteps() {
  return (
    <section className="dn-where dn-steps" aria-labelledby="h-steps">
      <div className="dn-wrap">
        <div className="head">
          <div>
            <p className="dn-eyebrow">איך זה עובד</p>
            <h2 id="h-steps">
              בוקר אחד, <em>ברכה אחת שמגיעה עד הבית</em>
            </h2>
          </div>
          <p>
            לא צריך ניסיון ולא צריך להתחייב מעבר לבוקר הזה. כל מתנדב ומתנדבת עם כלי תחבורה מאפשרים לנו להגיע לעוד בתים לפני החג.
          </p>
        </div>
        <ol className="dn-steps-list">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="n" aria-hidden="true">
                {s.n}
              </span>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>

        <div className="dn-join-more">
          <div className="share">
            <h3>מכירים מישהו שירצה להצטרף?</h3>
            <p>שתפו, הפיצו, וכל מתנדב נוסף הוא עוד בית שמקבל את הברכה בזמן.</p>
            <ShareJoin />
          </div>
          <div className="give">
            <h3>לא יכולים להגיע?</h3>
            <p>אפשר לעזור גם בתרומה. לעמותה אישור לפי סעיף 46.</p>
            <Link className="dn-btn" href="/donate">
              <span>לתרומה</span>
              <span className="dn-ar">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
