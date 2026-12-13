// ראש עמוד "הצטרפו אלינו": הקריאה למתנדבים, פרטי החלוקה וטופס ההרשמה
import Image from "next/image";
import JoinForm from "./JoinForm";
import { JOIN_EVENT } from "./joinEvent";
import photo from "../../../public/team-2/join-herbs.webp";

const ways = ["רכב", "אופנוע", "אופניים", "תחבורה ציבורית"];

export default function JoinHero() {
  return (
    <section className="dn-hero" aria-labelledby="h-join">
      <div className="dn-wrap">
        <div className="panel">
          <div className="copy">
            <p className="dn-eyebrow">חלוקת תווי הקנייה ל{JOIN_EVENT.holiday}</p>
            <h1 id="h-join" className="dn-join-h1">
              התו הוא הסיבה. <em>המשמעות היא בדרך.</em>
            </h1>
            <p className="lede">
              לפני כל חג אנחנו יוצאים לבתים של ניצולי שואה וקשישים עריריים בתל אביב-יפו, עם תו קנייה לחג וזר פרחים. אנחנו עדיין
              זקוקים למתנדבים ומתנדבות עם כלי תחבורה. הצטרפו אלינו ותנו משמעות לברכת &quot;שנה טובה&quot;.
            </p>
            <ul className="chips">
              <li>
                <b>מתי</b>
                {JOIN_EVENT.dateLabel}
              </li>
              <li>
                <b>שעות</b>
                {JOIN_EVENT.timeLabel}
              </li>
              <li>
                <b>איפה</b>
                {JOIN_EVENT.area}
              </li>
            </ul>
            <p className="dn-join-ways">
              <span>אפשר להגיע עם</span>
              {ways.map((w) => (
                <b key={w}>{w}</b>
              ))}
            </p>
          </div>
          <JoinForm />
          <figure className="photo">
            <Image
              src={photo}
              alt="מתנדבת מחבקת את כתפו של קשיש מחייך בביתו, והוא מחזיק עציץ רוזמרין עטוף יוטה ומעטפה עם תו הקנייה לחג"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              placeholder="blur"
              className="dn-join-photo"
            />
            <figcaption>צילום: יוסי רון</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
