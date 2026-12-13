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
import { t, e } from "./_components/text";
import EditBridge from "@/app/_shared/EditBridge";

export default function AboutPage() {
  return (
    <main className="t1-about">
      <EditBridge />
      <AboutHero />
      <AboutStory />

      <section className="t1-members">
        <div className="t1-wrap">
          <div className="t1-sec-head">
            <h2 {...e("members_title")}>{t("members_title")}</h2>
            <p {...e("members_lead")}>{t("members_lead")}</p>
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
            <p {...e("band_text")}>{t("band_text")}</p>
            <a className="t1-btn" href="/donate">
              <span {...e("band_btn")}>{t("band_btn")}</span>
              <i aria-hidden>←</i>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
