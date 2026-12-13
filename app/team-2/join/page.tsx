import type { Metadata } from "next";
import "../_components/donate.css";
import JoinHero from "../_components/JoinHero";
import JoinSteps from "../_components/JoinSteps";

// עמוד "הצטרפו אלינו": הרשמת מתנדבים לחלוקת תווי הקנייה לחג (מוצג בכתובת /join)
export const metadata: Metadata = {
  title: "הצטרפו אלינו · קבוצת שורשים",
  description: "הרשמה להתנדבות בחלוקת תווי הקנייה לחג לבתים של ניצולי שואה וקשישים בתל אביב-יפו.",
};

export default function JoinPage() {
  return (
    <main className="dn" id="main">
      <JoinHero />
      <JoinSteps />
    </main>
  );
}
