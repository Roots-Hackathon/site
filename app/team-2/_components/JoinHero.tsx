// ראש עמוד "הצטרפו אלינו": הקריאה למתנדבים, פרטי החלוקה וטופס ההרשמה
import Image from "next/image";
import JoinForm from "./JoinForm";
import { t, e } from "./joinText";
import photo from "../../../public/team-2/join-herbs.webp";

const ways = ["way_1", "way_2", "way_3", "way_4"];

export default function JoinHero() {
  return (
    <section className="dn-hero" aria-labelledby="h-join">
      <div className="dn-wrap">
        <div className="panel">
          <div className="copy">
            <p className="dn-eyebrow">
              <span>
                <span {...e("hero_eyebrow_prefix")}>{t("hero_eyebrow_prefix")}</span>
                <span {...e("event_holiday")}>{t("event_holiday")}</span>
              </span>
            </p>
            <h1 id="h-join" className="dn-join-h1">
              <span {...e("hero_title")}>{t("hero_title")}</span> <em {...e("hero_title_accent")}>{t("hero_title_accent")}</em>
            </h1>
            <p className="lede" {...e("hero_lede")}>{t("hero_lede")}</p>
            <ul className="chips">
              <li>
                <b {...e("chip_when")}>{t("chip_when")}</b>
                <span {...e("event_date")}>{t("event_date")}</span>
              </li>
              <li>
                <b {...e("chip_hours")}>{t("chip_hours")}</b>
                <span {...e("event_time")}>{t("event_time")}</span>
              </li>
              <li>
                <b {...e("chip_where")}>{t("chip_where")}</b>
                <span {...e("event_area")}>{t("event_area")}</span>
              </li>
            </ul>
            <p className="dn-join-ways">
              <span {...e("ways_intro")}>{t("ways_intro")}</span>
              {ways.map((w) => (
                <b key={w} {...e(w)}>{t(w)}</b>
              ))}
            </p>
          </div>
          <JoinForm />
          <figure className="photo">
            <span className="dn-blob pink" aria-hidden="true" />
            <span className="dn-blob sand" aria-hidden="true" />
            <span className="dn-mk">
            <Image
              src={photo}
              alt={t("photo_alt")}
              {...e("photo_alt", "alt")}
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              placeholder="blur"
              className="dn-join-photo"
            />
            </span>
            <figcaption {...e("photo_credit")}>{t("photo_credit")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
