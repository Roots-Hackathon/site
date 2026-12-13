// שותפים ותודות. הרשימה נקראת מ-content/people.json (השדה partners),
// כך שהעמותה יכולה לעדכן אותה בדף הניהול (/admin). למי שיש link - הכרטיס הופך לקישור.
import { people } from "@/app/_shared/content";
import { t, e } from "./text";

export default function AboutPartners() {
  return (
    <section className="t1-partners">
      <div className="t1-wrap">
        <div className="t1-sec-head">
          <h2 {...e("partners_title")}>{t("partners_title")}</h2>
          <p {...e("partners_lead")}>{t("partners_lead")}</p>
        </div>
        <ul className="t1-partner-grid">
          {people.partners.map((p) => {
            const body = (
              <>
                <span className="t1-partner-role">{p.role}</span>
                <span className="t1-partner-name">{p.name}</span>
              </>
            );
            return (
              <li key={p.name} className="t1-partner">
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer">
                    {body}
                  </a>
                ) : (
                  <div>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
