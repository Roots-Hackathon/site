// English page - קבוצת שורשים. שייך לדף הבית (ורד). הכתובת באתר: /en
// באותה שפה של דף הבית: הריבוע האורגני, ורוד להדגשה, חותמת מסתובבת ופאטרן הלוגו. התמונות מ-public/home.
// פרטי הקשר נשלפים מ-content/ (העמותה מעדכנת אותם בדף הניהול).
import type { Metadata } from "next";
import { site } from "../_shared/content";

export const metadata: Metadata = {
  title: "Shorashim Group · Holiday vouchers and flowers for those who are alone",
  description:
    "A fully volunteer-run nonprofit in Tel Aviv-Yafo. Before Rosh Hashanah and Passover we bring holiday food vouchers, flowers and a warm visit to lonely elderly people, Holocaust survivors and families in need.",
};

const sq = 'url("/home/mark-square.png") center/100% 100% no-repeat';

const css = `
html.shr-on .en{color:var(--ink);font-family:var(--f-text);overflow-x:clip}
html.shr-on .en p{font-size:var(--t-body);line-height:1.6;margin:0}
html.shr-on .en h2{font:700 var(--t-h2)/1.08 var(--f-display);color:var(--night);margin:0 0 20px;letter-spacing:-.01em}
html.shr-on .en h2 em,html.shr-on .en h1 em{font-style:normal;color:var(--pink)}
html.shr-on .en .sq{-webkit-mask:${sq};mask:${sq}}
html.shr-on .en .btn .ar svg{transform:scaleX(-1)}
html.shr-on .en .tlink{font-weight:600;color:var(--night);text-underline-offset:5px}
@supports (animation-timeline:view()){
  html.shr-on .en .rv{animation:en-in linear both;animation-timeline:view();animation-range:entry 5% cover 28%}
}
@keyframes en-in{from{opacity:0;translate:0 36px}to{opacity:1;translate:0 0}}
@keyframes en-float{from{transform:translateY(-9px) rotate(-3deg)}to{transform:translateY(9px) rotate(3deg)}}
@keyframes en-spin{to{rotate:360deg}}

/* hero */
html.shr-on .en-hero{padding-block:clamp(28px,4vw,64px) clamp(70px,9vw,130px)}
html.shr-on .en-hero .wrap{display:grid;gap:44px;align-items:center}
html.shr-on .en h1{font:700 clamp(2.4rem,1.2rem + 3.3vw,4.3rem)/1.02 var(--f-display);color:var(--night);margin:0 0 22px;letter-spacing:-.02em;max-width:15ch}
html.shr-on .en h1 em{display:block}
html.shr-on .en-hero .lede{max-width:46ch;color:var(--ink-2)}
html.shr-on .en .ctas{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:14px 24px;margin-top:30px}
html.shr-on .en-hero .art{position:relative;width:min(100%,620px);justify-self:center}
html.shr-on .en-hero .ph{display:block;aspect-ratio:752/700;overflow:hidden}
html.shr-on .en-hero .ph img{width:100%;height:100%;object-fit:cover}
html.shr-on .en .blob{position:absolute;aspect-ratio:752/856;background:var(--c);-webkit-mask:${sq};mask:${sq};rotate:var(--r);animation:en-float var(--t,7s) ease-in-out infinite alternate}
html.shr-on .en-hero .b1{--c:var(--pink);--r:-30deg;--t:8s;width:19%;top:-8%;left:-6%}
html.shr-on .en-hero .b2{--c:var(--sand);--r:24deg;--t:6.5s;width:13%;bottom:-6%;right:14%}
html.shr-on .en-hero .b3{--c:var(--mint);--r:-12deg;--t:9s;width:9%;top:10%;right:-3%}
html.shr-on .en .seal{position:absolute;width:clamp(110px,24%,150px);aspect-ratio:1;left:-4%;bottom:6%;border-radius:50%;background:var(--forest);color:var(--paper);display:grid;place-items:center}
html.shr-on .en .seal svg{position:absolute;inset:0;width:100%;height:100%;animation:en-spin 22s linear infinite}
html.shr-on .en .seal text{font:600 14.5px var(--f-text);letter-spacing:.06em;fill:currentColor;text-transform:uppercase}
html.shr-on .en .seal i{width:30%;aspect-ratio:752/856;background:var(--mint);-webkit-mask:url("/home/mark-full.png") center/contain no-repeat;mask:url("/home/mark-full.png") center/contain no-repeat}

/* what we bring */
html.shr-on .en-gifts{background:var(--stone);padding-block:var(--sec)}
html.shr-on .en-gifts .head{max-width:30ch;margin-bottom:clamp(36px,5vw,64px)}
html.shr-on .en-gifts .grid{display:grid;gap:clamp(40px,5vw,72px)}
html.shr-on .en .gift{display:grid;gap:24px;align-content:start}
html.shr-on .en .gift .ph{display:block;aspect-ratio:752/856;width:min(100%,300px);overflow:hidden;rotate:var(--r);transition:rotate .9s cubic-bezier(.2,.7,.2,1)}
html.shr-on .en .gift:hover .ph{rotate:0deg}
html.shr-on .en .gift img{width:100%;height:100%;object-fit:cover}
html.shr-on .en .gift h3{font:700 var(--t-h3)/1.15 var(--f-display);color:var(--night);margin:0 0 8px}
html.shr-on .en .gift p{color:var(--ink-2);max-width:40ch}

/* about */
html.shr-on .en-about{padding-block:var(--sec)}
html.shr-on .en-about .big{font:700 clamp(1.5rem,1rem + 1.9vw,2.6rem)/1.3 var(--f-display);color:var(--night);max-width:34ch;margin:0}
html.shr-on .en-about .big b{color:var(--pink)}
html.shr-on .en .facts{display:grid;gap:22px;margin-top:clamp(32px,4vw,52px)}
html.shr-on .en .facts div{border-top:2px solid var(--night);padding-top:16px;color:var(--ink-2)}
html.shr-on .en .facts strong{display:block;font:700 clamp(2.4rem,1.6rem + 3vw,4rem)/1 var(--f-display);color:var(--night);margin-bottom:10px}

/* a letter */
html.shr-on .en-letter{background:var(--stone) url("/home/logo-pattern.png") 0 0/300px repeat;padding-block:var(--sec)}
html.shr-on .en-letter figure{margin:0 auto;max-width:880px;text-align:center}
html.shr-on .en-letter blockquote{margin:0;font:300 clamp(1.6rem,1rem + 2.4vw,2.9rem)/1.35 var(--f-display);color:var(--night)}
html.shr-on .en-letter blockquote::before{content:"“";display:block;font:700 5rem/.6 var(--f-display);color:var(--pink);margin-bottom:12px}
html.shr-on .en-letter figcaption{margin-top:22px;color:var(--ink-2)}

/* donate */
html.shr-on .en-give{position:relative;isolation:isolate;background:var(--night);color:var(--paper);padding-block:var(--sec);overflow:clip}
html.shr-on .en-give h2{color:var(--paper)}
html.shr-on .en-give h2 em{color:var(--mint)}
html.shr-on .en-give .wrap{display:grid;gap:clamp(40px,6vw,88px)}
html.shr-on .en-give p{max-width:46ch;opacity:.9}
html.shr-on .en-give .b4{--c:var(--forest);--r:18deg;--t:10s;width:clamp(200px,30vw,420px);right:-6%;top:-12%;z-index:-1}
html.shr-on .en-give .b5{--c:var(--pink);--r:-24deg;--t:7s;width:clamp(44px,5vw,70px);left:5%;bottom:10%;z-index:-1}
html.shr-on .en .bank{background:rgba(246,243,238,.07);border:1px solid rgba(246,243,238,.16);border-radius:var(--r);padding:clamp(24px,3vw,40px);align-self:start}
html.shr-on .en .bank h3{font:700 var(--t-h3)/1.2 var(--f-display);margin:0 0 18px;color:var(--paper)}
html.shr-on .en .bank dl{display:grid;grid-template-columns:max-content 1fr;gap:10px 22px;margin:0 0 18px}
html.shr-on .en .bank dt{color:var(--mint);font-weight:600}
html.shr-on .en .bank dd{margin:0;font-variant-numeric:tabular-nums}
html.shr-on .en .bank .note{font-size:var(--t-small);opacity:.75}

/* contact */
html.shr-on .en-contact{padding-block:var(--sec)}
html.shr-on .en-contact .wrap{display:grid;gap:36px;align-items:center}
html.shr-on .en .ways{display:grid;gap:14px}
html.shr-on .en .way{display:flex;align-items:center;gap:16px;text-decoration:none;color:var(--night);font:600 1.25rem/1.2 var(--f-text);padding:16px 0;border-bottom:1px solid var(--line)}
html.shr-on .en .way span{display:grid;place-items:center;width:48px;height:48px;flex:none;color:var(--paper);background:var(--c);-webkit-mask:${sq};mask:${sq}}
html.shr-on .en .way span svg{width:20px;height:20px;color:var(--paper)}
html.shr-on .en .way small{display:block;font-weight:400;font-size:var(--t-small);color:var(--ink-2);margin-bottom:4px}

@media (min-width:900px){
  html.shr-on .en-hero .wrap{grid-template-columns:1.05fr .95fr;gap:56px}
  html.shr-on .en-gifts .wrap{display:grid;grid-template-columns:.85fr 2fr;gap:56px;align-items:start}
  html.shr-on .en-gifts .head{margin:0;position:sticky;top:110px}
  html.shr-on .en-gifts .grid{grid-template-columns:1fr 1fr}
  html.shr-on .en-gifts .gift:nth-child(2){margin-top:70px}
  html.shr-on .en .facts{grid-template-columns:repeat(3,1fr);gap:clamp(20px,3vw,44px)}
  html.shr-on .en-give .wrap{grid-template-columns:1fr 1fr;align-items:start}
  html.shr-on .en-contact .wrap{grid-template-columns:1fr 1fr;gap:72px}
}
@media (max-width:520px){html.shr-on .en .bank dl{grid-template-columns:1fr;gap:2px}html.shr-on .en .bank dd{margin-bottom:10px}}
@media (prefers-reduced-motion:reduce){html.shr-on .en .blob,html.shr-on .en .seal svg{animation:none}html.shr-on .en .rv{animation:none}}
`;

const Arrow = () => (
  <span className="ar">
    <svg>
      <use href="#i-arrow" />
    </svg>
  </span>
);

export default function EnglishPage() {
  return (
    <main className="en" lang="en" dir="ltr">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="en-hero" aria-labelledby="en-h1">
        <div className="wrap">
          <div>
            <h1 id="en-h1">
              A holiday voucher and flowers, <em>for those who are alone</em>
            </h1>
            <p className="lede">
              Since 2000, before every Rosh Hashanah and Passover, our volunteers knock on the doors of lonely
              elderly people, Holocaust survivors and families from the Ethiopian community in Tel Aviv-Yafo, with a
              holiday food voucher, flowers, a hug and holiday wishes.
            </p>
            <div className="ctas">
              <a className="btn" href="/donate">
                Donate for the holiday
                <Arrow />
              </a>
              <a className="tlink" href={site.whatsapp_group} target="_blank" rel="noopener">
                or volunteer with us
              </a>
            </div>
          </div>
          <div className="art">
            <i className="blob b1" aria-hidden="true" />
            <i className="blob b3" aria-hidden="true" />
            <span className="ph sq">
              <img
                src="/home/hero-visit.webp"
                alt="Two volunteers laughing with an elderly woman at her home, holding the holiday voucher, flowers and a plant"
                width={1600}
                height={1008}
              />
            </span>
            <i className="blob b2" aria-hidden="true" />
            <span className="seal" role="img" aria-label="People for people, since 2000">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <defs>
                  <path id="en-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
                </defs>
                <text>
                  <textPath href="#en-ring" textLength="460" lengthAdjust="spacing">
                    People for people • Since 2000 • People for people • Since 2000 •
                  </textPath>
                </text>
              </svg>
              <i aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      <section className="en-gifts" aria-labelledby="en-gifts-h">
        <div className="wrap">
          <h2 id="en-gifts-h" className="head rv">
            Two small things, <em>right on time</em> for the holiday
          </h2>
          <div className="grid">
            <article className="gift rv">
              <span className="ph sq" style={{ ["--r" as string]: "-4deg" }}>
                <img src="/team-2/q-voucher.webp" alt="A volunteer hands a holiday voucher envelope to an elderly woman at home" loading="lazy" width={900} height={1125} />
              </span>
              <div>
                <h3>A holiday food voucher</h3>
                <p>
                  Accepted at major supermarket chains, so everyone can choose the groceries they want for their own
                  holiday table.
                </p>
              </div>
            </article>
            <article className="gift rv">
              <span className="ph sq" style={{ ["--r" as string]: "5deg" }}>
                <img src="/team-2/q-flowers.webp" alt="A volunteer hands a bouquet of sunflowers through a car window" loading="lazy" width={900} height={1125} />
              </span>
              <div>
                <h3>A plant or a bouquet</h3>
                <p>
                  A message of love and holiday joy. A small gesture that brings great hope to someone who spends the
                  holiday alone.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="en-about" aria-label="About Shorashim Group">
        <div className="wrap">
          <p className="big rv">
            For more than two decades we have been visiting <b>lonely elderly people</b> and{" "}
            <b>Holocaust survivors</b>, together with the city&apos;s social workers who know each of them personally.
            Very often it is <b>the visit itself</b> that moves them the most.
          </p>
          <div className="facts rv">
            <div>
              <strong>100%</strong>of every donation reaches the people we help
            </div>
            <div>
              <strong>~400</strong>people supported every year
            </div>
            <div>
              <strong>0</strong>salaries, offices or warehouses. We are all volunteers
            </div>
          </div>
        </div>
      </section>

      <section className="en-letter" aria-label="A thank-you letter">
        <div className="wrap">
          <figure className="rv">
            <blockquote>You moved me and made me so happy. The flowers fill the whole living room with their scent.</blockquote>
            <figcaption>From a letter by an elderly woman, Passover</figcaption>
          </figure>
        </div>
      </section>

      <section className="en-give" id="donate" aria-labelledby="en-give-h">
        <i className="blob b4" aria-hidden="true" />
        <i className="blob b5" aria-hidden="true" />
        <div className="wrap">
          <div className="rv">
            <h2 id="en-give-h">
              Every shekel reaches <em>the holiday table</em>
            </h2>
            <p>
              One-time or monthly, every donation turns into holiday vouchers and flowers for a home the social workers
              have introduced us to.
            </p>
            <div className="ctas">
              <a className="btn" href="/donate">
                Donate online
                <Arrow />
              </a>
            </div>
          </div>
          <div className="bank rv">
            <h3>Donating from abroad</h3>
            <dl>
              <dt>Account name</dt>
              <dd>Shorashim Group</dd>
              <dt>Bank</dt>
              <dd>Discount Bank, Dizengoff 55, Tel Aviv, Israel</dd>
              <dt>Branch</dt>
              <dd>147</dd>
              <dt>Account no.</dt>
              <dd>198718</dd>
              <dt>SWIFT</dt>
              <dd>IDBLILIT</dd>
              <dt>IBAN</dt>
              <dd>IL78 0111 4700 0012 1732 497</dd>
            </dl>
            <p className="note">
              Please add your name and address or email to the transfer, so we can send you a receipt. Registered
              nonprofit no. 580463321.
            </p>
          </div>
        </div>
      </section>

      <section className="en-contact" aria-labelledby="en-contact-h">
        <div className="wrap">
          <h2 id="en-contact-h" className="rv">
            We&apos;d love to <em>hear from you</em>
          </h2>
          <div className="ways rv">
            <a className="way" href="tel:+972557754004">
              <span style={{ ["--c" as string]: "var(--pink)" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <small>Phone</small>+972-55-775-4004
              </div>
            </a>
            <a className="way" href={`mailto:${site.email}`}>
              <span style={{ ["--c" as string]: "var(--forest)" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6h18v12H3zM3 7l9 6 9-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <small>Email</small>
                {site.email}
              </div>
            </a>
            <a className="way" href={site.whatsapp_group} target="_blank" rel="noopener">
              <span style={{ ["--c" as string]: "var(--mint)" }}>
                <svg>
                  <use href="#i-wa" />
                </svg>
              </span>
              <div>
                <small>Volunteers</small>Join our WhatsApp group
              </div>
            </a>
            <a className="way" href={site.facebook} target="_blank" rel="noopener">
              <span style={{ ["--c" as string]: "var(--night)" }}>
                <svg>
                  <use href="#i-fb" />
                </svg>
              </span>
              <div>
                <small>Follow us</small>Facebook
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
