// איך זה עובד: שלושה צעדים מההרשמה ועד הדלת, ובקשה לשתף
import Link from "next/link";
import Arrow from "./Arrow";
import ShareJoin from "./ShareJoin";
import { t, e } from "./joinText";

const steps = [1, 2, 3].map((n) => ({ n: String(n), h: `step_${n}_title`, p: `step_${n}_text` }));

export default function JoinSteps() {
  return (
    <section className="dn-where dn-steps" aria-labelledby="h-steps">
      <div className="dn-wrap">
        <div className="head">
          <div>
            <p className="dn-eyebrow" {...e("steps_eyebrow")}>{t("steps_eyebrow")}</p>
            <h2 id="h-steps">
              <span {...e("steps_title")}>{t("steps_title")}</span> <em {...e("steps_title_accent")}>{t("steps_title_accent")}</em>
            </h2>
          </div>
          <p {...e("steps_text")}>{t("steps_text")}</p>
        </div>
        <ol className="dn-steps-list">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="n" aria-hidden="true">
                {s.n}
              </span>
              <h3 {...e(s.h)}>{t(s.h)}</h3>
              <p {...e(s.p)}>{t(s.p)}</p>
            </li>
          ))}
        </ol>

        <div className="dn-join-more">
          <div className="share">
            <h3 {...e("share_title")}>{t("share_title")}</h3>
            <p {...e("share_text")}>{t("share_text")}</p>
            <ShareJoin />
          </div>
          <div className="give">
            <h3 {...e("give_title")}>{t("give_title")}</h3>
            <p {...e("give_text")}>{t("give_text")}</p>
            <Link className="dn-btn" href="/donate">
              <span {...e("give_btn")}>{t("give_btn")}</span>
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
