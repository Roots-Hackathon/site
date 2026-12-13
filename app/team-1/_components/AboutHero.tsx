import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="t1-hero">
      <div className="t1-wrap">
        <div className="t1-hero-box">
          <div>
            <h1>
              אודות
              <span>קבוצת שורשים</span>
            </h1>
            <p className="t1-hero-lead">
              מזה למעלה משני עשורים מוקדשת פעילותנו לאוכלוסייה המבוגרת הערירית ולשורדי ושורדות השואה בתל אביב-יפו, תוך
              ליווי של כ-400 נפשות מדי שנה.
            </p>
          </div>
          <div className="t1-hero-pics" aria-hidden>
            <span className="t1-blob pink" />
            <span className="t1-blob sand" />
            <div className="t1-pic a">
              <Image src="/team-1/hero-visit.jpg" alt="" width={900} height={600} sizes="(min-width: 900px) 40vw, 80vw" priority />
            </div>
            <div className="t1-pic b">
              <Image src="/team-1/hero-plant.jpg" alt="" width={600} height={600} sizes="(min-width: 900px) 25vw, 50vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
