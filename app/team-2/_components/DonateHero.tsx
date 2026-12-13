// ראש עמוד התרומה: הכותרת, שורת אמון ותיבת התרומה
import Image from "next/image";
import DonateBox from "./DonateBox";
import visit from "../../../public/team-2/hero-visit.webp";

const trust = [
  { b: "100%", t: "מהתרומה מגיעים אליהם" },
  { b: "35%", t: "חוזרים אליכם בזיכוי ממס" },
  { b: "מאז 2000", t: "בהתנדבות מלאה" },
];

export default function DonateHero() {
  return (
    <section className="dn-hero" aria-labelledby="h-donate">
      <div className="dn-wrap">
        <div className="panel">
          <div className="copy">
            <p className="dn-eyebrow">תרומה לקבוצת שורשים</p>
            <h1 id="h-donate">
              כל שקל מגיע <em>לשולחן החג</em>
            </h1>
            <p className="lede">
              אין לנו משכורות, מחסנים או משרדים. כל תרומה הופכת לשובר מזון ולזר פרחים, ומגיעה לבית של קשישים עריריים, ניצולי שואה
              ומשפחות מהקהילה האתיופית בתל אביב-יפו.
            </p>
            <ul className="chips">
              {trust.map((c) => (
                <li key={c.b}>
                  <b>{c.b}</b>
                  {c.t}
                </li>
              ))}
            </ul>
          </div>
          <DonateBox />
          <figure className="photo">
              <Image src={visit} alt="מתנדב ומתנדבת צוחקים יחד עם קשישה בביתה, שמחזיקה את שובר החג, עם זר ועציץ" fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" />
              <figcaption>צילום: פליישמן, יוצרים תוכן בסטילס ווידאו</figcaption>
            </figure>
        </div>
      </div>
    </section>
  );
}
