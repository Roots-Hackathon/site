import { t, e } from "./text";

export default function AboutStory() {
  return (
    <>
      <section className="t1-stats">
        <div className="t1-wrap">
          <p>
            <b {...e("stats_years")}>{t("stats_years")}</b>
            <span {...e("stats_text1")}>{t("stats_text1")}</span>
            <b {...e("stats_people")}>{t("stats_people")}</b> <span {...e("stats_text2")}>{t("stats_text2")}</span>
            <b {...e("stats_percent")}>{t("stats_percent")}</b> <span {...e("stats_text3")}>{t("stats_text3")}</span>
          </p>
        </div>
      </section>

      <section className="t1-story">
        <div className="t1-wrap">
          <div className="t1-story-grid">
            <div className="t1-card dark">
              <h3 {...e("story1_title")}>{t("story1_title")}</h3>
              <p {...e("story1_text")}>{t("story1_text")}</p>
            </div>
            <div className="t1-card sand">
              <h3 {...e("story2_title")}>{t("story2_title")}</h3>
              <p {...e("story2_text")}>{t("story2_text")}</p>
            </div>
            <div className="t1-card mint">
              <h3 {...e("story3_title")}>{t("story3_title")}</h3>
              <p {...e("story3_text")}>{t("story3_text")}</p>
            </div>
          </div>
          <p className="t1-legal" {...e("legal")}>
            {t("legal")}
          </p>
        </div>
      </section>
    </>
  );
}
