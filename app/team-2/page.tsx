// תרומה. שייך לצוות 2 (צוות תרומה). כל מה שבתיקייה team-2 שייך לצוות 2 בלבד.
// קומפוננטות של הצוות: app/team-2/_components · תמונות: public/team-2
// הכתובת באתר: /donate
// הטקסטים: content/pages/donate.json (נערכים בפאנל הניהול).
import type { Metadata } from "next";
import "./_components/donate.css";
import EditBridge from "@/app/_shared/EditBridge";
import DonateHero from "./_components/DonateHero";
import WhereItGoes from "./_components/WhereItGoes";
import DonateFaq from "./_components/DonateFaq";

export const metadata: Metadata = {
  title: "תרומה · קבוצת שורשים",
  description: "כל שקל מגיע לשולחן החג: תרומה בכרטיס אשראי, ביט, PayPal או העברה בנקאית. 35% חוזרים בזיכוי ממס לפי סעיף 46.",
};

export default function DonatePage() {
  return (
    <main className="dn" id="main">
      <EditBridge />
      <DonateHero />
      <WhereItGoes />
      <DonateFaq />
    </main>
  );
}
