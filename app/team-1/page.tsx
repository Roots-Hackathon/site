// אודות קבוצת שורשים. שייך לצוות 1 (צוות אודות). כל מה שבתיקייה team-1 שייך לצוות 1 בלבד.
// קומפוננטות של הצוות: app/team-1/_components · תמונות: public/team-1
// הכתובת באתר: /about

import "./_components/about.css";
import AboutHero from "./_components/AboutHero";
import AboutStory from "./_components/AboutStory";
import AboutPartners from "./_components/AboutPartners";
import AboutPhotographers from "./_components/AboutPhotographers";
import MemberCard from "./_components/MemberCard";
import { members } from "./_components/members";

export default function AboutPage() {
  return (
    <main className="t1-about">
      <AboutHero />
      <AboutStory />

      <section className="t1-members">
        <div className="t1-wrap">
          <div className="t1-sec-head">
            <h2>חברי העמותה</h2>
            <p>עמותת &quot;קבוצת שורשים&quot; פועלת בעזרתם של מאות אנשים המתנדבים בזמנם הפרטי</p>
          </div>
          <div className="t1-grid">
            {members.map((m) => (
              <MemberCard key={m.name} member={m} />
            ))}
          </div>
        </div>
      </section>

      <AboutPhotographers />
      <AboutPartners />

      <section className="t1-band">
        <div className="t1-wrap">
          <div className="t1-band-box">
            <p>כל תרומה, קבועה או חד-פעמית, מאירה חיים ומחממת לבבות</p>
            <a className="t1-btn" href="/donate">
              לתרומה
              <i aria-hidden>←</i>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
