// לאן הכסף הולך: שובר, זר, ו-100% מגיע אליהם
import Image from "next/image";
import voucher from "../../../public/team-2/gift-voucher.webp";
import flowers from "../../../public/team-2/gift-flowers.webp";

export default function WhereItGoes() {
  return (
    <section className="dn-where" aria-labelledby="h-where">
      <div className="dn-wrap">
        <div className="head">
          <div>
            <p className="dn-eyebrow">לאן התרומה הולכת</p>
            <h2 id="h-where">
              שני דברים קטנים, <em>שמגיעים בדיוק בזמן</em>
            </h2>
          </div>
          <p>
            פעמיים בשנה, בראש השנה ובפסח, אנחנו מחלקים שוברי מזון וזרי פרחים. את הבתים מכירות לנו העובדות הסוציאליות של לשכות הרווחה
            בעיר.
          </p>
        </div>
        <div className="cards">
          <article className="card">
            <div className="img">
              <Image src={voucher} alt="מעטפה עם שובר לחג קשורה בחוט, על שולחן עץ עם שיבולים ותמרים" fill sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw" placeholder="blur" />
            </div>
            <div className="body">
              <h3>שובר מזון לחג</h3>
              <p>כרטיס מזון לרשתות השיווק, כדי שכל אחד יבחר בעצמו מה יהיה על שולחן החג שלו.</p>
              <span className="price">180 ₪ = שובר לחג למשפחה אחת</span>
            </div>
          </article>
          <article className="card">
            <div className="img">
              <Image src={flowers} alt="זר צבעוני של צבעונים וחרציות עטוף בנייר חום, על שולחן עץ" fill sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw" placeholder="blur" />
            </div>
            <div className="body">
              <h3>זר פרחים צבעוני</h3>
              <p>הזר אומר למי שלבד שזוכרים אותו. לפעמים זה הדבר שמחכים לו הכי הרבה.</p>
            </div>
          </article>
          <article className="card card--stat">
            <span className="big">100%</span>
            <div>
              <h3>מהתרומה מגיעים אליהם</h3>
              <p>העמותה פועלת בהתנדבות מלאה כבר יותר משני עשורים, ולכן כל שקל הופך לשובר ולזר.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
