// שאלות נפוצות על תרומה. התשובות מבוססות על התקנון ועל עמוד התרומה באתר הקיים.
// השאלות והתשובות: content/pages/donate.json (faq_1_q, faq_1_a וכו'). שאלה חדשה: מוסיפים זוג שדות שם ומספר כאן.
import { EMAIL, PHONE, WHATSAPP_URL } from "./links";
import { t, e } from "./donateText";

const faq = [1, 2, 3, 4, 5].map((n) => ({ q: `faq_${n}_q`, a: `faq_${n}_a` }));

export default function DonateFaq() {
  return (
    <section className="dn-faq" aria-labelledby="h-faq">
      <div className="dn-wrap grid">
        <div className="side">
          <h2 id="h-faq">
            <span {...e("faq_title")}>{t("faq_title")}</span> <em {...e("faq_title_accent")}>{t("faq_title_accent")}</em>
          </h2>
          <p>
            <span {...e("faq_intro_1")}>{t("faq_intro_1")}</span> <span dir="ltr">{PHONE}</span>{" "}
            <span {...e("faq_intro_2")}>{t("faq_intro_2")}</span>{" "}
            <a href={`mailto:${EMAIL}`}>
              <span dir="ltr">{EMAIL}</span>
            </a>
            .
          </p>
          <a className="dn-btn dn-btn--ghost" href={WHATSAPP_URL} target="_blank" rel="noopener">
            <span {...e("faq_whatsapp_btn")}>{t("faq_whatsapp_btn")}</span>
          </a>
        </div>
        <div className="list">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>
                <span {...e(f.q)}>{t(f.q)}</span>
              </summary>
              <p {...e(f.a)}>{t(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
