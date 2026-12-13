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
          <div className="t1-hero-pics">
            {/* הצורות: הסימן של הלוגו, כמו בדף הבית */}
            <span className="t1-blob pink" aria-hidden />
            <span className="t1-blob sand" aria-hidden />
            <div className="t1-pic a">
              <span className="t1-mk">
                <Image
                  src="/team-1/hero-volunteers.jpg"
                  alt="ארבע מתנדבות בחולצות קבוצת שורשים מחזיקות פרחים"
                  width={1600}
                  height={1066}
                  sizes="(min-width: 900px) 45vw, 90vw"
                  priority
                />
              </span>
            </div>
            <div className="t1-pic b">
              <span className="t1-mk">
                <Image
                  src="/team-1/hero-home-visit.jpg"
                  alt="מתנדב מעניק זר פרחים לקשיש בביתו"
                  width={1400}
                  height={934}
                  sizes="(min-width: 900px) 20vw, 45vw"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
