// הצלמים שמלווים את העמותה. הרשימה נקראת מ-content/people.json (השדה photographers),
// כך שהעמותה יכולה לעדכן אותה בדף הניהול (/admin). למי שיש link - השם הופך לקישור.
import { people } from "@/app/_shared/content";
import { t, e } from "./text";

export default function AboutPhotographers() {
  return (
    <section className="t1-photogs">
      <div className="t1-wrap">
        <div className="t1-sec-head">
          <h2 {...e("photogs_title")}>{t("photogs_title")}</h2>
          <p {...e("photogs_lead")}>{t("photogs_lead")}</p>
        </div>
        <ul className="t1-chips">
          {people.photographers.map((p) => (
            <li key={p.name}>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  {p.name}
                </a>
              ) : (
                <span>{p.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
