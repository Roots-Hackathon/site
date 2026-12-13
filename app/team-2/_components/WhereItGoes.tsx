// לאן הכסף הולך: שובר, זר, ו-100% מגיע אליהם
import Image from "next/image";
import { t, e } from "./donateText";
import voucher from "../../../public/team-2/q-voucher.webp";
import flowers from "../../../public/team-2/q-flowers.webp";

export default function WhereItGoes() {
  return (
    <section className="dn-where" aria-labelledby="h-where">
      <div className="dn-wrap">
        <div className="head">
          <div>
            <p className="dn-eyebrow" {...e("where_eyebrow")}>{t("where_eyebrow")}</p>
            <h2 id="h-where">
              <span {...e("where_title")}>{t("where_title")}</span> <em {...e("where_title_accent")}>{t("where_title_accent")}</em>
            </h2>
          </div>
          <p {...e("where_text")}>{t("where_text")}</p>
        </div>
        <div className="cards">
          <article className="card">
            <div className="img">
              <Image src={voucher} alt={t("card_voucher_alt")} {...e("card_voucher_alt", "alt")} fill style={{ objectPosition: "50% 12%" }} sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw" placeholder="blur" />
            </div>
            <div className="body">
              <h3 {...e("card_voucher_title")}>{t("card_voucher_title")}</h3>
              <p {...e("card_voucher_text")}>{t("card_voucher_text")}</p>
              <span className="price" {...e("card_voucher_price")}>{t("card_voucher_price")}</span>
            </div>
          </article>
          <article className="card">
            <div className="img">
              <Image src={flowers} alt={t("card_flowers_alt")} {...e("card_flowers_alt", "alt")} fill sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw" placeholder="blur" />
            </div>
            <div className="body">
              <h3 {...e("card_flowers_title")}>{t("card_flowers_title")}</h3>
              <p {...e("card_flowers_text")}>{t("card_flowers_text")}</p>
            </div>
          </article>
          <article className="card card--stat">
            <span className="big" {...e("card_stat_big")}>{t("card_stat_big")}</span>
            <div>
              <h3 {...e("card_stat_title")}>{t("card_stat_title")}</h3>
              <p {...e("card_stat_text")}>{t("card_stat_text")}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
