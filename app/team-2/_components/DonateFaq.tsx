// שאלות נפוצות על תרומה. התשובות מבוססות על התקנון ועל עמוד התרומה באתר הקיים.
import { EMAIL, PHONE, WHATSAPP_URL } from "./links";

const faq = [
  {
    q: "התרומה מוכרת לזיכוי ממס?",
    a: "כן. לעמותה אישור לפי סעיף 46 לפקודת מס הכנסה, ו-35% מהתרומה חוזרים אליכם בזיכוי ממס.",
  },
  {
    q: "איך מקבלים קבלה?",
    a: "על כל תרומה נשלחת קבלה עם אישור לפי סעיף 46. בהעברה בנקאית הבנק מעביר לנו רק את שם התורם, אז שלחו לנו שם, תעודת זהות וכתובת או מייל.",
  },
  {
    q: "אפשר לתרום בביט?",
    a: "כן. בדף התשלום המאובטח אפשר לבחור ביט, כרטיס אשראי או Google Pay, ולחלק עד 12 תשלומים.",
  },
  {
    q: "אפשר לבטל תרומה?",
    a: "כן, תוך 14 יום, לפי חוק הגנת הצרכן. פנו אלינו בוואטסאפ או במייל ונטפל בזה.",
  },
  {
    q: "מי יכול לתרום באתר?",
    a: "כל מי שמלאו לו 18. אנחנו לא שומרים את פרטי האשראי שלכם.",
  },
];

export default function DonateFaq() {
  return (
    <section className="dn-faq" aria-labelledby="h-faq">
      <div className="dn-wrap grid">
        <div className="side">
          <h2 id="h-faq">
            שאלות <em>לפני שתורמים</em>
          </h2>
          <p>
            לא מצאתם תשובה? כתבו לנו בוואטסאפ <span dir="ltr">{PHONE}</span> או במייל{" "}
            <a href={`mailto:${EMAIL}`}>
              <span dir="ltr">{EMAIL}</span>
            </a>
            .
          </p>
          <a className="dn-btn dn-btn--ghost" href={WHATSAPP_URL} target="_blank" rel="noopener">
            שאלה בוואטסאפ
          </a>
        </div>
        <div className="list">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
