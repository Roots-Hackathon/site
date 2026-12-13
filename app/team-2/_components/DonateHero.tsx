// ראש עמוד התרומה: הכותרת, שורת אמון ותיבת התרומה
import Image from "next/image";
import DonateBox from "./DonateBox";
import { t, e } from "./donateText";
import visit from "../../../public/team-2/hero-visit.webp";

const trust = ["trust_1", "trust_2", "trust_3"];

export default function DonateHero() {
  return (
    <section className="dn-hero" aria-labelledby="h-donate">
      <div className="dn-wrap">
        <div className="panel">
          <div className="copy">
            <p className="dn-eyebrow" {...e("hero_eyebrow")}>{t("hero_eyebrow")}</p>
            <h1 id="h-donate">
              <span {...e("hero_title")}>{t("hero_title")}</span> <em {...e("hero_title_accent")}>{t("hero_title_accent")}</em>
            </h1>
            <p className="lede" {...e("hero_lede")}>{t("hero_lede")}</p>
            <ul className="chips">
              {trust.map((k) => (
                <li key={k}>
                  <b {...e(`${k}_big`)}>{t(`${k}_big`)}</b>
                  <span {...e(`${k}_text`)}>{t(`${k}_text`)}</span>
                </li>
              ))}
            </ul>
          </div>
          <DonateBox />
          <figure className="photo">
              <Image src={visit} alt={t("hero_photo_alt")} {...e("hero_photo_alt", "alt")} fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" />
              <figcaption {...e("hero_photo_credit")}>{t("hero_photo_credit")}</figcaption>
            </figure>
        </div>
      </div>
    </section>
  );
}
