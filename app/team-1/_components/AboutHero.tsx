import Image from "next/image";
import { t, e } from "./text";

export default function AboutHero() {
  return (
    <section className="t1-hero">
      <div className="t1-wrap">
        <div className="t1-hero-box">
          <div>
            <h1>
              <span {...e("title")}>{t("title")}</span>
              <span className="t1-h1-sub" {...e("title_sub")}>
                {t("title_sub")}
              </span>
            </h1>
            <p className="t1-hero-lead" {...e("hero_lead")}>
              {t("hero_lead")}
            </p>
          </div>
          <div className="t1-hero-pics">
            {/* הצורות: הסימן של הלוגו, כמו בדף הבית */}
            <span className="t1-blob pink" aria-hidden />
            <span className="t1-blob sand" aria-hidden />
            <div className="t1-pic a">
              <span className="t1-mk">
                <Image
                  src="/team-1/hero-volunteers.jpg"
                  alt={t("hero_img1_alt")}
                  {...e("hero_img1_alt", "alt")}
                  width={1600}
                  height={1066}
                  sizes="(min-width: 900px) 45vw, 90vw"
                  priority
                />
              </span>
            </div>
            <div className="t1-pic b">
              <span className="t1-mk">
                <Image
                  src="/team-1/hero-home-visit.jpg"
                  alt={t("hero_img2_alt")}
                  {...e("hero_img2_alt", "alt")}
                  width={1400}
                  height={934}
                  sizes="(min-width: 900px) 20vw, 45vw"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
