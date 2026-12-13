import data from "@/content/pages/home.json";
import { pageText, type PageFile } from "@/app/_shared/editable";
// דף הבית של קבוצת שורשים - עיצוב: קרן ארליכמן. נוצר מהעמוד המאושר (design/keren-arlihman).
// כאן: התוכן (html) והסקריפטים של העמוד. ההדר, הפוטר וה-css משותפים לכל האתר: app/_shared/chrome.ts
const { t } = pageText("home", data as PageFile);
/* טקסט מהקובץ, מוגן לשימוש בתוך HTML */
const T = (k: string) =>
  t(k).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
/* סימון לעורך הוויזואלי בפאנל */
const E = (k: string) => `data-edit="home:${k}"`;
/* כותרת שמתחילה שורה חדשה אחרי הפסיק האחרון ("...שני עשורים, / בלי מחסן אחד"); הרווח נשאר בטקסט, כך שהעורך שומר אותו כמו שהוא */
const TBreak = (k: string) => T(k).replace(/, (?!.*, )(.+)$/, ', <span class="nl">$1</span>');

export const html = `<main id="main">

<!-- 01 · הירו -->
<section class="hero" aria-labelledby="h-hero">
  <div class="cut" aria-hidden="true"><img class="c-leaf" src="/home/cut-leaf.webp" alt="" width="256" height="640"><img class="c-pink" src="/home/cut-tulip-pink.webp" alt="" width="252" height="740"><img class="c-bq" src="/home/cut-bouquet.webp" alt="" width="700" height="1050"><img class="c-daisy" src="/home/cut-daisy.webp" alt="" width="304" height="468"><img class="c-coral" src="/home/cut-tulip-coral.webp" alt="" width="264" height="720"><img class="c-env" src="/home/cut-envelope.webp" alt="" width="760" height="507"></div>
  <div class="meet" aria-hidden="true"><svg class="roots15" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMin slice"><g fill="none" stroke="currentColor" stroke-linecap="round"><path class="w1" pathLength="1" d="M720 0 C724 40 712 80 718 124 C724 170 710 206 716 244"/><path class="w1" pathLength="1" d="M716 8 C700 40 676 58 666 92 C656 128 626 150 600 176 C574 202 560 222 548 244"/><path class="w1" pathLength="1" d="M724 8 C740 42 766 60 776 96 C786 130 816 152 842 178 C866 202 878 224 890 244"/><path class="w1" pathLength="1" d="M710 22 C676 38 624 40 584 62 C540 86 506 120 454 140 C400 160 360 196 322 244"/><path class="w1" pathLength="1" d="M730 22 C764 38 816 42 856 64 C900 88 934 122 986 142 C1040 162 1080 198 1118 244"/><path class="w2" pathLength="1" d="M584 62 C560 92 566 128 546 156 C530 180 530 212 520 244"/><path class="w2" pathLength="1" d="M856 64 C880 94 874 130 894 158 C910 182 910 214 920 244"/><path class="w2" pathLength="1" d="M454 140 C420 140 392 128 360 132 C324 136 296 126 262 132"/><path class="w2" pathLength="1" d="M986 142 C1020 142 1048 130 1080 134 C1116 138 1144 128 1178 134"/><path class="w2" pathLength="1" d="M666 92 C646 112 650 140 636 162 C624 182 630 210 622 240"/><path class="w2" pathLength="1" d="M776 96 C796 116 792 144 806 166 C818 186 812 212 820 240"/><path class="w2" pathLength="1" d="M400 162 C380 188 386 214 372 244"/><path class="w2" pathLength="1" d="M1040 164 C1060 190 1054 216 1068 244"/><path class="w3" pathLength="1" d="M262 132 C230 146 206 142 176 156 C150 168 124 166 96 178"/><path class="w3" pathLength="1" d="M1178 134 C1210 148 1234 144 1264 158 C1290 170 1316 168 1344 180"/><path class="w3" pathLength="1" d="M360 132 C346 112 324 108 312 90"/><path class="w3" pathLength="1" d="M1080 134 C1094 114 1116 110 1128 92"/><path class="w3" pathLength="1" d="M718 124 C736 146 752 148 760 172"/><path class="w3" pathLength="1" d="M716 160 C700 176 690 180 684 200"/><path class="w3" pathLength="1" d="M546 156 C528 160 512 176 494 180"/><path class="w3" pathLength="1" d="M894 158 C912 162 928 178 946 182"/><path class="w3" pathLength="1" d="M600 176 C590 196 600 214 592 236"/><path class="w3" pathLength="1" d="M842 178 C852 198 842 216 850 236"/><path class="w3" pathLength="1" d="M322 244 C300 226 276 228 254 214 C236 202 214 204 196 196"/><path class="w3" pathLength="1" d="M1118 244 C1140 226 1164 228 1186 214 C1204 202 1226 204 1244 196"/><path class="w3" pathLength="1" d="M176 156 C160 180 160 206 146 230"/><path class="w3" pathLength="1" d="M1264 158 C1280 182 1280 208 1294 232"/></g></svg><img class="m-elder" src="/home/hand-elder.webp" alt="" width="1120" height="519"><img class="m-giver" src="/home/hand-giver.webp" alt="" width="1120" height="440"></div>
  <div class="wrap">
    <div>
      <p class="eyebrow" data-r ${E("hero_eyebrow")}>${T("hero_eyebrow")}</p>
      <h1 id="h-hero" data-r><span class="h1a" ${E("hero_title_1")}>${T("hero_title_1")}</span> <span class="h1b" ${E("hero_title_2")}>${T("hero_title_2")}</span> <em ${E("hero_title_3")}>${T("hero_title_3")}</em></h1>
      <div class="hero-sub">
        <p class="lede" data-r ${E("hero_lede")}>${T("hero_lede")}</p>
        <div>
          <div class="ctas" data-r>
            <a class="btn" href="/donate"><span ${E("hero_btn_donate")}>${T("hero_btn_donate")}</span><span class="ar"><svg><use href="#i-arrow"/></svg></span></a>
            <a class="btn btn--ghost" href="/volunteer" ${E("hero_btn_volunteer")}>${T("hero_btn_volunteer")}</a>
          </div>
          <p class="tax" data-r><span><i></i> <span ${E("hero_tax_1")}>${T("hero_tax_1")}</span></span><span><i></i> <span ${E("hero_tax_2")}>${T("hero_tax_2")}</span></span><span><i></i> <span ${E("hero_tax_3")}>${T("hero_tax_3")}</span></span></p>
        </div>
      </div>
    </div>
    <figure class="ph21"><span class="m21"><img src="/home/hero-visit.webp" alt="${T("hero_img_main_alt")}" width="1158" height="730" fetchpriority="high" ${E("hero_img_main_alt")} data-edit-attr="alt"></span><i class="st21 st-a" aria-hidden="true"></i><i class="st21 st-b" aria-hidden="true"></i><i class="st21 st-c" aria-hidden="true"></i><i class="st21 st-d" aria-hidden="true"></i><i class="st21 st-e" aria-hidden="true"></i><span class="seal22" role="img" aria-label="${T("hero_seal_label")}" ${E("hero_seal_label")} data-edit-attr="aria-label"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="sr22" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"/></defs><g class="rg"><text text-anchor="middle"><textPath href="#sr22" startOffset="50%" textLength="436" lengthAdjust="spacing" ${E("hero_seal_text")}>${T("hero_seal_text")}</textPath></text></g></svg><i class="mk" aria-hidden="true"></i></span><span class="tg24 to-l" style="--x:39%;--y:37%"><i></i><b ${E("hero_tag_flowers")}>${T("hero_tag_flowers")}</b></span><span class="tg24 to-l" style="--x:55%;--y:67%"><i></i><b ${E("hero_tag_voucher")}>${T("hero_tag_voucher")}</b></span><span class="tg24 to-r" style="--x:81%;--y:47%"><i></i><b ${E("hero_tag_volunteers")}>${T("hero_tag_volunteers")}</b></span><figcaption ${E("hero_photo_credit")}>${T("hero_photo_credit")}</figcaption></figure>
    <figure class="art8" id="art8"><span class="bk" style="--c:var(--sand);--r:-17deg;--x:-6%" aria-hidden="true"></span><span class="bk" style="--c:var(--mint);--r:9deg;--x:4%" aria-hidden="true"></span><span class="fr"><img src="/home/hero-v1.webp" alt="${T("hero_img_hands_alt")}" width="1672" height="941" ${E("hero_img_hands_alt")} data-edit-attr="alt"></span><span class="lg11" aria-hidden="true"><i class="mk"></i></span><span class="badge9" aria-hidden="true"><svg class="ring" viewBox="0 0 200 200"><defs><path id="ring9" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text text-anchor="middle"><textPath href="#ring9" startOffset="50%" ${E("hero_ring_text")}>${T("hero_ring_text")}</textPath></text></svg><i class="mk"></i></span><span class="tag17 tg-a" aria-hidden="true"><i></i><span ${E("hero_label_voucher")}>${T("hero_label_voucher")}</span></span><span class="tag17 tg-b" aria-hidden="true"><i></i><span ${E("hero_label_door")}>${T("hero_label_door")}</span></span></figure>
    <div class="trio"><span class="tf t1"><img src="/home/voucher-close.webp" alt="${T("hero_img_envelope_alt")}" width="800" height="913" ${E("hero_img_envelope_alt")} data-edit-attr="alt"></span><span class="tf t2"><img src="/home/hero-v1.webp" alt="${T("hero_img_handover_alt")}" width="1672" height="941" ${E("hero_img_handover_alt")} data-edit-attr="alt"></span><span class="tf t3"><img src="/home/flowers-close.webp" alt="${T("hero_img_bouquet_alt")}" width="800" height="913" ${E("hero_img_bouquet_alt")} data-edit-attr="alt"></span><span class="tf t4"><img src="/home/envelopes-crate.webp" alt="${T("hero_img_box_alt")}" width="800" height="910" ${E("hero_img_box_alt")} data-edit-attr="alt"></span><span class="tf t5"><img src="/home/hands-tie.webp" alt="${T("hero_img_tying_alt")}" width="800" height="910" ${E("hero_img_tying_alt")} data-edit-attr="alt"></span></div>

    <div class="art4" id="art4" aria-hidden="true"><img class="bq4" src="/home/cut-bouquet.webp" alt="" width="700" height="1050"><div class="sm s-card"><svg viewBox="0 0 240 280"><use href="#s-card"/></svg></div><div class="sm s-pct"><span><b>100%</b><small ${E("hero_art_small")}>${T("hero_art_small")}</small></span></div></div>
    <div class="art5" id="art5" aria-hidden="true">
      <div class="tile" style="--i:0">
<div class="f a" style="--c:var(--forest);--r:-3deg"><img class="pic" src="/home/hero-v1.webp" alt="" loading="lazy"></div>
<div class="f b" style="--c:var(--night);--r:-3deg"><svg viewBox="0 0 240 280"><use href="#s-bouquet"/></svg></div>
</div>
      <div class="tile" style="--i:1">
<div class="f a" style="--c:var(--night);--r:2deg"><svg viewBox="0 0 240 280"><use href="#s-bouquet"/></svg></div>
<div class="f b" style="--c:var(--night);--r:2deg"><span class="w" ${E("hero_art_word_1")}>${T("hero_art_word_1")}</span></div>
</div>
      <div class="tile" style="--i:2">
<div class="f a" style="--c:var(--sand);--r:-2deg"><img class="pic" src="/home/flowers-close.webp" alt="" loading="lazy"></div>
<div class="f b" style="--c:var(--mint);--r:-2deg"><svg viewBox="0 0 240 280"><use href="#s-card"/></svg></div>
</div>
      <div class="tile" style="--i:3">
<div class="f a" style="--c:var(--mint);--r:4deg"><svg viewBox="0 0 240 280"><use href="#s-card"/></svg></div>
<div class="f b" style="--c:var(--sand);--r:4deg"><span class="t">100%</span></div>
</div>
      <div class="tile" style="--i:4">
<div class="f a" style="--c:var(--sand);--r:3deg"><span class="t">100%</span></div>
<div class="f b" style="--c:var(--mint);--r:3deg"><img class="pic" src="/home/voucher-close.webp" alt="" loading="lazy"></div>
</div>
      <div class="tile" style="--i:5">
<div class="f a" style="--c:var(--stone);--r:-4deg"><img class="pic" src="/home/hands-tie.webp" alt="" loading="lazy"></div>
<div class="f b" style="--c:var(--stone);--r:-4deg"><i class="mk"></i></div>
</div>
      <div class="tile" style="--i:6">
<div class="f a" style="--c:var(--stone);--r:2deg"><i class="mk"></i></div>
<div class="f b" style="--c:var(--night);--r:2deg"><svg viewBox="0 0 240 280"><use href="#s-bouquet"/></svg></div>
</div>
      <div class="tile" style="--i:7">
<div class="f a" style="--c:var(--mint);--r:-3deg"><img class="pic" src="/home/gift-voucher.webp" alt="" loading="lazy"></div>
<div class="f b" style="--c:var(--mint);--r:-3deg"><svg viewBox="0 0 240 280"><use href="#s-card"/></svg></div>
</div>
      <div class="tile" style="--i:8">
<div class="f a" style="--c:var(--forest);--r:-2deg"><span class="w" ${E("hero_art_word_2")}>${T("hero_art_word_2")}</span></div>
<div class="f b" style="--c:var(--sand);--r:-2deg"><span class="t">100%</span></div>
</div>
      <div class="tile" style="--i:9">
<div class="f a" style="--c:var(--mint);--r:3deg"><svg viewBox="0 0 240 280"><use href="#s-card"/></svg></div>
<div class="f b" style="--c:var(--sand);--r:3deg"><img class="pic" src="/home/gift-flowers.webp" alt="" loading="lazy"></div>
</div>
      <div class="tile" style="--i:10">
<div class="f a" style="--c:var(--night);--r:-4deg"><img class="pic" src="/home/envelopes-crate.webp" alt="" loading="lazy"></div>
<div class="f b" style="--c:var(--stone);--r:-4deg"><i class="mk"></i></div>
</div>
      <div class="tile" style="--i:11">
<div class="f a" style="--c:var(--night);--r:2deg"><svg viewBox="0 0 240 280"><use href="#s-bouquet"/></svg></div>
<div class="f b" style="--c:var(--forest);--r:2deg"><span class="w" ${E("hero_art_word_3")}>${T("hero_art_word_3")}</span></div>
</div>
    </div>
    <div class="art6" id="art6" aria-hidden="true">
      <div class="c6" style="--c:var(--stone);--x:-78%;--y:48%;--r:-9deg;--d:8;--i:0"><i class="mk"></i></div>
      <div class="c6" style="--c:var(--sand);--x:78%;--y:42%;--r:8deg;--d:12;--i:1"><span class="t">100%<small ${E("hero_art_small")}>${T("hero_art_small")}</small></span></div>
      <div class="c6" style="--c:var(--mint);--x:-72%;--y:-42%;--r:-6deg;--d:16;--i:2"><svg viewBox="0 0 240 280"><use href="#s-card"/></svg></div>
      <div class="c6" style="--c:var(--forest);--x:74%;--y:-48%;--r:7deg;--d:20;--i:3"><span class="w" ${E("hero_art_word_1")}>${T("hero_art_word_1")}</span></div>
      <div class="c6" style="--c:var(--night);--x:0%;--y:-4%;--r:-2deg;--d:26;--i:4"><svg viewBox="0 0 240 280"><use href="#s-bouquet"/></svg></div>
    </div>
    <div class="bl20" aria-hidden="true">
      <span class="b20 b1"><img src="/home/real-table.webp" alt=""></span>
      <span class="b20 b2"></span>
      <span class="b20 b3"><img src="/home/real-street.webp" alt=""></span>
      <span class="b20 b4"><img src="/home/real-door.webp" alt=""></span><span class="b20 b7"></span>
      <span class="b20 b5"><img src="/home/real-kitchen.webp" alt=""></span>
      <span class="b20 b6"></span>
    </div>
    <figure class="p16" aria-hidden="true">
      <img src="/home/hero-v1.webp" alt="" width="1672" height="941">
      <span class="pl16 pl-a"><i></i><span ${E("hero_pill_1")}>${T("hero_pill_1")}</span></span>
      <span class="pl16 pl-b"><i></i><span ${E("hero_pill_2")}>${T("hero_pill_2")}</span></span>
      <span class="pl16 pl-c"><i></i><span ${E("hero_pill_3")}>${T("hero_pill_3")}</span></span>
    </figure>
    <div class="row16">
      <div class="st16 st-a"><b>2000</b><span ${E("hero_stat_1")}>${T("hero_stat_1")}</span></div>
      <div class="st16 st-img"><img src="/home/voucher-close.webp" alt="" loading="lazy" width="800" height="913"><b>100%</b><span ${E("hero_stat_2")}>${T("hero_stat_2")}</span></div>
      <div class="st16 st-img"><img src="/home/hands-tie.webp" alt="" loading="lazy"><b>2</b><span ${E("hero_stat_3")}>${T("hero_stat_3")}</span></div>
      <a class="st16 st-go" href="/donate" aria-label="${T("hero_stat_go_label")}" ${E("hero_stat_go_label")} data-edit-attr="aria-label"><svg><use href="#i-arrow"/></svg></a>
    </div>
  </div>
  <div class="mq9" aria-hidden="true"><div class="mq9-t"><span ${E("marquee_text")}>${T("marquee_text")}</span><span ${E("marquee_text")}>${T("marquee_text")}</span></div></div>
</section>


<!-- 02 · מספרים -->
<section class="facts" aria-label="${T("facts_label")}" ${E("facts_label")} data-edit-attr="aria-label">
  <div class="wrap">
    <div class="fact" data-r><strong>100%</strong><span ${E("fact_1")}>${T("fact_1")}</span></div>
    <div class="fact" data-r><strong data-count="26">26</strong><span ${E("fact_2")}>${T("fact_2")}</span></div>
    <div class="fact" data-r><strong><span class="ph">[[000]]</span></strong><span ${E("fact_3")}>${T("fact_3")}</span></div>
    <div class="fact" data-r><strong><span class="ph">[[000]]</span></strong><span ${E("fact_4")}>${T("fact_4")}</span></div>
  </div>
  <p class="fsent" data-r><span ${E("facts_sentence_1")}>${T("facts_sentence_1")}</span> <b ${E("facts_sentence_2")}>${T("facts_sentence_2")}</b><span ${E("facts_sentence_3")}>${T("facts_sentence_3")}</span> <b ${E("facts_sentence_4")}>${T("facts_sentence_4")}</b><span ${E("facts_sentence_5")}>${T("facts_sentence_5")}</span> <b ${E("facts_sentence_6")}>${T("facts_sentence_6")}</b>, <b ${E("facts_sentence_7")}>${T("facts_sentence_7")}</b> <span ${E("facts_sentence_8")}>${T("facts_sentence_8")}</span> <b ${E("facts_sentence_9")}>${T("facts_sentence_9")}</b> <span ${E("facts_sentence_10")}>${T("facts_sentence_10")}</span> <b ${E("facts_sentence_11")}>${T("facts_sentence_11")}</b>.</p>
</section>


<!-- ?v=19 · איך זה עובד -->
<section class="how19" aria-labelledby="h-how">
  <div class="wrap">
    <h2 id="h-how" data-r ${E("how_title")}>${T("how_title")}</h2>
    <ol>
      <svg class="ln" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M60 20 C 260 -4, 420 44, 600 20 S 940 -4, 1140 20" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
      <li data-r><span class="n">1</span><h3 ${E("how_1_title")}>${T("how_1_title")}</h3><p ${E("how_1_text")}>${T("how_1_text")}</p></li>
      <li data-r><span class="n">2</span><h3 ${E("how_2_title")}>${T("how_2_title")}</h3><p ${E("how_2_text")}>${T("how_2_text")}</p></li>
      <li data-r><span class="n">3</span><h3 ${E("how_3_title")}>${T("how_3_title")}</h3><p ${E("how_3_text")}>${T("how_3_text")}</p></li>
    </ol>
  </div>
</section>
<!-- 03 · מה העמותה נותנת (הבלוק הבולט אחרי ההירו) -->
<section class="give" aria-labelledby="h-give">
  <div class="wrap">
    <div class="give-head">
      <div>
        <h2 id="h-give" data-r ${E("give_title")}>${T("give_title")}</h2>
      </div>
      <p data-r ${E("give_text")}>${T("give_text")}</p>
    </div>
    <div class="gifts">
      <article class="gift gift--card" data-r>
        <figure class="gpic" style="--r:-4deg"><span class="gbk" aria-hidden="true"></span><span class="gfr"><img src="/home/fb-voucher.webp" alt="${T("give_1_img_alt")}" width="1400" height="933" style="object-position:50% 40%" loading="lazy" ${E("give_1_img_alt")} data-edit-attr="alt"></span></figure>
        <h3 ${E("give_1_title")}>${T("give_1_title")}</h3>
        <p ${E("give_1_text")}>${T("give_1_text")}</p>
      </article>
      <article class="gift gift--flower" data-r>
        <figure class="gpic" style="--r:4deg"><span class="gbk" aria-hidden="true"></span><span class="gfr"><img src="/home/photos/q-rose.webp" alt="${T("give_2_img_alt")}" width="1200" height="1600" style="object-position:50% 40%" loading="lazy" ${E("give_2_img_alt")} data-edit-attr="alt"></span></figure>
        <h3 ${E("give_2_title")}>${T("give_2_title")}</h3>
        <p ${E("give_2_text")}>${T("give_2_text")}</p>
      </article>
    </div>
    <div class="who3" id="who3"><dl><div class="w3-st" style="--c:var(--mint);--r:-9deg"><dt><span class="w3-b" aria-hidden="true"></span><b ${E("give_who_q")}>${T("give_who_q")}</b></dt><dd ${E("give_who_a")}>${T("give_who_a")}</dd></div><div class="w3-st" style="--c:var(--pink);--r:7deg"><dt><span class="w3-b" aria-hidden="true"></span><b ${E("give_when_q")}>${T("give_when_q")}</b></dt><dd ${E("give_when_a")}>${T("give_when_a")}</dd></div><div class="w3-st" style="--c:var(--sand);--r:-4deg"><dt><span class="w3-b" aria-hidden="true"></span><b ${E("give_how_q")}>${T("give_how_q")}</b></dt><dd ${E("give_how_a")}>${T("give_how_a")}</dd></div></dl></div>
    <div class="gift-strip" data-r>
      <p ${E("give_strip_text")}>${T("give_strip_text")}</p>
      <a class="btn" href="/donate"><span ${E("give_strip_btn")}>${T("give_strip_btn")}</span><span class="ar"><svg><use href="#i-arrow"/></svg></span></a>
    </div>
  </div>
</section>

<!-- 04 · תקציר אודות -->
<section class="about" id="about" aria-labelledby="h-about">
  <div class="wrap">
    <div class="about-pics" data-r>
      <img class="a" src="/home/photos/6cdb2964c9.jpg" alt="${T("about_img_1_alt")}" loading="lazy" ${E("about_img_1_alt")} data-edit-attr="alt">
      <img class="b" src="/home/photos/2cd7f55cb6.jpg" alt="${T("about_img_2_alt")}" loading="lazy" ${E("about_img_2_alt")} data-edit-attr="alt">
      <p class="pcr pcr--pic" ${E("about_photo_credit")}>${T("about_photo_credit")}</p>
    </div>
    <div class="text">
      <h2 id="h-about" data-r ${E("about_title")}>${TBreak("about_title")}</h2>
      <p data-r ${E("about_text")}>${T("about_text")}</p>
      <p class="quote" data-r ${E("about_quote")}>${T("about_quote")}</p>
      <a class="link-arrow" href="/about" data-r><span ${E("about_link")}>${T("about_link")}</span> <svg width="18" height="18" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
  </div>
</section>

<!-- 05 · התנדבות + טופס -->
<section class="vol on-dark" id="volunteer" aria-labelledby="h-vol">
  <div class="wrap">
    <div class="text">
      <h2 id="h-vol" data-r ${E("vol_title")}>${T("vol_title")}</h2>
      <p data-r ${E("vol_text")}>${T("vol_text")}</p>
      <ul class="ways">
        <li data-r><svg aria-hidden="true"><use href="#i-cal"/></svg><div><b ${E("vol_way_1_title")}>${T("vol_way_1_title")}</b><span ${E("vol_way_1_text")}>${T("vol_way_1_text")}</span></div></li>
        <li data-r><svg aria-hidden="true"><use href="#i-hands"/></svg><div><b ${E("vol_way_2_title")}>${T("vol_way_2_title")}</b><span ${E("vol_way_2_text")}>${T("vol_way_2_text")}</span></div></li>
      </ul>
    </div>
    <form class="form" id="vol-form" data-to="shorashimgroup@gmail.com" data-r novalidate>
      <h3 ${E("vol_form_title")}>${T("vol_form_title")}</h3>
      <p ${E("vol_form_intro")}>${T("vol_form_intro")}</p>
      <div class="f2">
        <div class="field"><label for="f-name"><span ${E("vol_form_name")}>${T("vol_form_name")}</span><span class="req" aria-hidden="true"> *</span></label><input id="f-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="f-phone"><span ${E("vol_form_phone")}>${T("vol_form_phone")}</span><span class="req" aria-hidden="true"> *</span></label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:end" required></div>
        <div class="field"><label for="f-mail"><span ${E("vol_form_email")}>${T("vol_form_email")}</span><span class="req" aria-hidden="true"> *</span></label><input id="f-mail" name="email" type="email" autocomplete="email" dir="ltr" style="text-align:end" required></div>
        <div class="field"><label for="f-as" ${E("vol_form_as")}>${T("vol_form_as")}</label><select id="f-as" name="as"><option ${E("vol_form_as_1")}>${T("vol_form_as_1")}</option><option ${E("vol_form_as_2")}>${T("vol_form_as_2")}</option><option ${E("vol_form_as_3")}>${T("vol_form_as_3")}</option></select></div>
      </div>
      <fieldset class="choice">
        <legend ${E("vol_form_choice_title")}>${T("vol_form_choice_title")}</legend>
        <div>
          <label><input type="checkbox" name="help" value="1"><span ${E("vol_form_choice_1")}>${T("vol_form_choice_1")}</span></label>
          <label><input type="checkbox" name="help" value="2"><span ${E("vol_form_choice_2")}>${T("vol_form_choice_2")}</span></label>
          <label><input type="checkbox" name="help" value="3"><span ${E("vol_form_choice_3")}>${T("vol_form_choice_3")}</span></label>
          <label><input type="checkbox" name="help" value="4"><span ${E("vol_form_choice_4")}>${T("vol_form_choice_4")}</span></label>
        </div>
      </fieldset>
      <div class="field"><label for="f-notes" ${E("vol_form_notes")}>${T("vol_form_notes")}</label><textarea id="f-notes" name="notes" rows="3"></textarea></div>
      <label class="consent"><input type="checkbox" id="f-consent" name="consent" required><span><span ${E("vol_form_consent")}>${T("vol_form_consent")}</span><a href="/privacy" ${E("vol_form_consent_link")}>${T("vol_form_consent_link")}</a><span class="req" aria-hidden="true"> *</span></span></label>
      <button class="btn" type="submit"><span ${E("vol_form_btn")}>${T("vol_form_btn")}</span><span class="ar"><svg><use href="#i-arrow"/></svg></span></button>
      <p class="form-msg" role="status" aria-live="polite"></p>
      <p class="alt"><span ${E("vol_form_whatsapp_text")}>${T("vol_form_whatsapp_text")}</span> <a href="https://chat.whatsapp.com/LviJQCPW6BEHGpJ0s2HA9U" target="_blank" rel="noopener" ${E("vol_form_whatsapp_link")}>${T("vol_form_whatsapp_link")}</a></p>
    </form>
  </div>
</section>

<!-- 05ב · הקבוצה השקטה בוואטסאפ (לפי האפיון: ערוץ ההרשמה העיקרי לחלוקות, במקום ניוזלטר) -->
<section class="wa-join" id="whatsapp" aria-labelledby="h-wa">
  <div class="wrap">
    <div class="wa-card" data-r>
      <span class="wa-ic" aria-hidden="true"><svg><use href="#i-wa"/></svg></span>
      <div class="wa-txt">
        <h2 id="h-wa" ${E("wa_title")}>${T("wa_title")}</h2>
        <p ${E("wa_text")}>${T("wa_text")}</p>
      </div>
      <div class="wa-btns">
        <a class="btn btn--ghost" href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener" ${E("wa_ig_btn")}>${T("wa_ig_btn")}</a>
        <a class="btn" href="https://chat.whatsapp.com/LviJQCPW6BEHGpJ0s2HA9U" target="_blank" rel="noopener"><span ${E("wa_btn")}>${T("wa_btn")}</span><span class="ar"><svg><use href="#i-arrow"/></svg></span></a>
      </div>
    </div>
  </div>
</section>

<!-- 06 · טעימה מהגלריה -->
<section class="gal" id="gallery" aria-labelledby="h-gal">
  <div class="wrap">
    <div class="gal-head">
      <div>
        <h2 id="h-gal" data-r ${E("gal_title")}>${T("gal_title")}</h2>
      </div>
      <a class="btn btn--ghost" href="/gallery" data-r ${E("gal_btn")}>${T("gal_btn")}</a>
    </div>
    <div class="bento" data-r>
      <figure class="g1"><img src="/home/photos/9e433ef1b4.jpg" alt="${T("gal_1_alt")}" loading="lazy" ${E("gal_1_alt")} data-edit-attr="alt"></figure>
      <figure><img src="/home/photos/3b4177d33c.jpg" alt="${T("gal_2_alt")}" loading="lazy" ${E("gal_2_alt")} data-edit-attr="alt"></figure>
      <figure><img src="/home/photos/faec4bd5c0.jpg" alt="${T("gal_3_alt")}" loading="lazy" ${E("gal_3_alt")} data-edit-attr="alt"></figure>
      <figure><img src="/home/photos/58cdc75b38.jpg" alt="${T("gal_4_alt")}" loading="lazy" ${E("gal_4_alt")} data-edit-attr="alt"></figure>
      <figure><img src="/home/fb-plant.webp" alt="${T("gal_5_alt")}" loading="lazy" ${E("gal_5_alt")} data-edit-attr="alt"></figure>
    </div>
    <div class="tree-sc" aria-label="${T("gal_tree_label")}" ${E("gal_tree_label")} data-edit-attr="aria-label"><div class="tree" data-r>
      <svg class="tr-svg" viewBox="0 0 1000 600" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path class="b0" pathLength="1" d="M500 562 C497 500 505 430 500 330"/>
        <path class="b2" pathLength="1" d="M500 556 C470 572 440 584 396 600"/><path class="b2" pathLength="1" d="M500 556 C530 572 560 584 604 600"/><path class="b2" pathLength="1" d="M499 560 C492 578 486 590 476 600"/><path class="b2" pathLength="1" d="M501 560 C508 578 514 590 524 600"/>
        <path class="b1" data-b="lowL" pathLength="1" d="M500 405 C450 335 360 300 260 300 C180 300 110 290 40 262"/>
        <path class="b1" data-b="lowR" pathLength="1" d="M500 405 C550 335 640 300 740 300 C820 300 890 290 960 262"/>
        <path class="b1" data-b="highL" pathLength="1" d="M500 335 C470 250 400 170 300 140 C240 122 190 118 150 110"/>
        <path class="b1" data-b="highR" pathLength="1" d="M500 335 C530 250 600 170 700 140 C760 122 810 118 850 110"/>
        <path class="b1" data-b="top" pathLength="1" d="M500 335 C505 250 495 160 500 56"/>
        <path class="b2" pathLength="1" d="M300 140 C290 112 300 92 288 68"/><path class="b2" pathLength="1" d="M700 140 C710 112 700 92 712 68"/><path class="b2" pathLength="1" d="M180 298 C168 276 160 262 140 246"/><path class="b2" pathLength="1" d="M820 298 C832 276 840 262 860 246"/><path class="b2" pathLength="1" d="M498 230 C470 214 452 200 428 184"/><path class="b2" pathLength="1" d="M502 250 C530 232 550 220 574 204"/>
      </g></svg>
      <svg class="tr2" viewBox="0 0 1000 650" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round">
        <path class="sk" data-b="L" data-w="92" d="M500 690 L476 600 C440 470 310 300 70 132"/>
        <path class="sk" data-b="R" data-w="104" d="M470 690 L488 600 C536 456 690 360 790 256 C868 176 905 108 930 34"/>
        <path class="sk" data-b="C" data-w="40" data-from="L" d="M336 376 C356 270 374 150 392 22"/>
      </g></svg>
      <i class="lf lf2" style="--x:6;--y:17.5;--c:var(--mint);--r:-40deg;--s:3.6"></i><i class="lf lf2" style="--x:20.5;--y:34.6;--c:var(--pink);--r:15deg;--s:2.2"></i><i class="lf lf2" style="--x:39.6;--y:2;--c:var(--sand);--r:-20deg;--s:2.8"></i><i class="lf lf2" style="--x:93.6;--y:3;--c:var(--pink);--r:30deg;--s:3"></i><i class="lf lf2" style="--x:84;--y:22.2;--c:var(--mint);--r:60deg;--s:2.4"></i><i class="lf lf2" style="--x:68;--y:48;--c:var(--sand);--r:-30deg;--s:2.2"></i>
      <i class="lf" style="--x:4;--y:43;--c:var(--mint);--r:-40deg;--s:3.4"></i><i class="lf" style="--x:14;--y:40;--c:var(--pink);--r:20deg;--s:2.2"></i><i class="lf" style="--x:15;--y:18;--c:var(--sand);--r:-70deg;--s:3"></i><i class="lf" style="--x:28.8;--y:11;--c:var(--pink);--r:-20deg;--s:2.6"></i><i class="lf" style="--x:42.8;--y:30.5;--c:var(--mint);--r:-60deg;--s:2.4"></i><i class="lf" style="--x:57.4;--y:34;--c:var(--sand);--r:40deg;--s:2.4"></i><i class="lf" style="--x:71.2;--y:11;--c:var(--mint);--r:30deg;--s:2.8"></i><i class="lf" style="--x:85;--y:18;--c:var(--pink);--r:70deg;--s:2.6"></i><i class="lf" style="--x:86;--y:40;--c:var(--sand);--r:-20deg;--s:2.2"></i><i class="lf" style="--x:96;--y:43;--c:var(--mint);--r:40deg;--s:3.4"></i>
      <figure class="hang" data-b="lowL" style="--x:10;--y:47;--l:4cqw;--r:-3deg;--d:-1s;--e:.5s"><span class="str"></span><span class="fr"><img src="/home/photos/9e433ef1b4.jpg" alt="${T("gal_1_alt")}" loading="lazy" ${E("gal_1_alt")} data-edit-attr="alt"></span></figure>
      <figure class="hang" data-b="highL" style="--x:27;--y:22;--l:11cqw;--r:2deg;--d:-3s;--e:.7s"><span class="str"></span><span class="fr"><img src="/home/photos/3b4177d33c.jpg" alt="${T("gal_2_alt")}" loading="lazy" ${E("gal_2_alt")} data-edit-attr="alt"></span></figure>
      <figure class="hang hang--c" data-b="top" style="--x:50;--y:9.6;--l:3cqw;--r:-1.5deg;--d:-2s;--e:.9s"><span class="str"></span><span class="fr"><img src="/home/fb-plant.webp" alt="${T("gal_5_alt")}" loading="lazy" ${E("gal_5_alt")} data-edit-attr="alt"></span></figure>
      <figure class="hang" data-b="highR" style="--x:73;--y:22;--l:9cqw;--r:3deg;--d:-4s;--e:1.1s"><span class="str"></span><span class="fr"><img src="/home/photos/faec4bd5c0.jpg" alt="${T("gal_3_alt")}" loading="lazy" ${E("gal_3_alt")} data-edit-attr="alt"></span></figure>
      <figure class="hang" data-b="lowR" style="--x:90;--y:47;--l:5cqw;--r:-2deg;--d:-5s;--e:1.3s"><span class="str"></span><span class="fr"><img src="/home/photos/58cdc75b38.jpg" alt="${T("gal_4_alt")}" loading="lazy" ${E("gal_4_alt")} data-edit-attr="alt"></span></figure>
    </div></div>
    <p class="tree-hint" aria-hidden="true" ${E("gal_tree_hint")}>${T("gal_tree_hint")}</p>
    <p class="pcr" data-r><span ${E("gal_credits_1")}>${T("gal_credits_1")}</span><span ${E("gal_credits_2")}>${T("gal_credits_2")}</span></p>
  </div>
</section>

<!-- 07 · מכתבי תודה (טקסט חי, לא סריקות) -->
<section class="letters" aria-labelledby="h-let">
  <div class="wrap">
    <h2 id="h-let" data-r ${E("letters_title")}>${T("letters_title")}</h2>
    </div>
  <div class="mq" aria-label="${T("letters_label")}" ${E("letters_label")} data-edit-attr="aria-label">
    <div class="mq-row">
      <figure class="letter"><blockquote ${E("letter_1_text")}>${T("letter_1_text")}</blockquote><cite ${E("letter_1_from")}>${T("letter_1_from")}</cite></figure>
      <figure class="letter"><blockquote ${E("letter_2_text")}>${T("letter_2_text")}</blockquote><cite ${E("letter_2_from")}>${T("letter_2_from")}</cite></figure>
      <figure class="letter"><blockquote ${E("letter_3_text")}>${T("letter_3_text")}</blockquote><cite ${E("letter_3_from")}>${T("letter_3_from")}</cite></figure>
      <figure class="letter"><blockquote ${E("letter_4_text")}>${T("letter_4_text")}</blockquote><cite ${E("letter_4_from")}>${T("letter_4_from")}</cite></figure>
      <figure class="letter" aria-hidden="true"><blockquote ${E("letter_1_text")}>${T("letter_1_text")}</blockquote><cite ${E("letter_1_from")}>${T("letter_1_from")}</cite></figure>
      <figure class="letter" aria-hidden="true"><blockquote ${E("letter_2_text")}>${T("letter_2_text")}</blockquote><cite ${E("letter_2_from")}>${T("letter_2_from")}</cite></figure>
      <figure class="letter" aria-hidden="true"><blockquote ${E("letter_3_text")}>${T("letter_3_text")}</blockquote><cite ${E("letter_3_from")}>${T("letter_3_from")}</cite></figure>
      <figure class="letter" aria-hidden="true"><blockquote ${E("letter_4_text")}>${T("letter_4_text")}</blockquote><cite ${E("letter_4_from")}>${T("letter_4_from")}</cite></figure>
    </div>
  </div>
  <div class="wrap">
    <div class="track-nav">
      <button class="icon-btn" type="button" data-dir="-1" aria-label="${T("letters_prev_label")}" ${E("letters_prev_label")} data-edit-attr="aria-label"><svg style="transform:scaleX(-1)"><use href="#i-arrow"/></svg></button>
      <button class="icon-btn mq-pause" type="button" aria-pressed="false" aria-label="${T("letters_pause_label")}" ${E("letters_pause_label")} data-edit-attr="aria-label"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button>
      <button class="icon-btn" type="button" data-dir="1" aria-label="${T("letters_next_label")}" ${E("letters_next_label")} data-edit-attr="aria-label"><svg><use href="#i-arrow"/></svg></button>
    </div>
  </div>
</section>

<!-- 09 · עקבו אחרינו -->
<section class="follow" id="contact" aria-labelledby="h-fol">
  <div class="wrap">
    <div>
      <h2 id="h-fol" data-r ${E("follow_title")}>${T("follow_title")}</h2>
      <p data-r ${E("follow_text")}>${T("follow_text")}</p>
      <div class="socials" data-r>
        <a class="btn" href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener"><span dir="ltr">@shorashimgroup</span><span class="ar"><svg><use href="#i-ig"/></svg></span></a>
        <a class="btn btn--ghost" href="https://wa.me/972557754004" target="_blank" rel="noopener" ${E("follow_btn")}>${T("follow_btn")}</a>
      </div>
    </div>
    <!-- זמני: תמונות מהאתר הישן. בבנייה: פיד אינסטגרם או 6 תמונות אחרונות -->
    <div class="ig" data-r>
      <a href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener" aria-label="${T("follow_ig_label")}" ${E("follow_ig_label")} data-edit-attr="aria-label"><img src="/home/photos/c8dc32430c.jpg" alt="" loading="lazy"></a>
      <a href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener" aria-label="${T("follow_ig_label")}" ${E("follow_ig_label")} data-edit-attr="aria-label"><img src="/home/photos/2ddadf49dc.jpg" alt="" loading="lazy"></a>
      <a href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener" aria-label="${T("follow_ig_label")}" ${E("follow_ig_label")} data-edit-attr="aria-label"><img src="/home/photos/cc4516d542.jpg" alt="" loading="lazy"></a>
      <a href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener" aria-label="${T("follow_ig_label")}" ${E("follow_ig_label")} data-edit-attr="aria-label"><img src="/home/photos/9e433ef1b4.jpg" alt="" loading="lazy"></a>
      <a href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener" aria-label="${T("follow_ig_label")}" ${E("follow_ig_label")} data-edit-attr="aria-label"><img src="/home/photos/f402e63ac0.jpg" alt="" loading="lazy"></a>
      <a href="https://www.instagram.com/shorashimgroup" target="_blank" rel="noopener" aria-label="${T("follow_ig_label")}" ${E("follow_ig_label")} data-edit-attr="aria-label"><img src="/home/photos/7140ba2b43.jpg" alt="" loading="lazy"></a>
    </div>
  </div>
</section>

</main>

`;
export const jsonLd = "{\"@context\":\"https://schema.org\",\"@type\":\"NGO\",\"name\":\"קבוצת שורשים\",\"alternateName\":\"Shorashim Group\",\"url\":\"https://kvuzat-shorashim.com/\",\"foundingDate\":\"2000\",\"email\":\"shorashimgroup@gmail.com\",\"telephone\":\"+972-55-7754004\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"אביגדור המאירי 17\",\"addressLocality\":\"תל אביב-יפו\",\"addressCountry\":\"IL\"},\"sameAs\":[\"https://www.instagram.com/shorashimgroup\",\"https://www.facebook.com/ShorashimGroup\"]}";
export const bodyScripts: string[] = ["\n(()=>{\n  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;\n  // reveal\n  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{rootMargin:'0px 0px -8% 0px'});\n  document.querySelectorAll('[data-r]').forEach((el,i)=>{ el.style.transitionDelay = (Math.min(i%5,4)*70)+'ms'; io.observe(el); });\n  // hero stamps: in, then the tulips grow\n  requestAnimationFrame(()=>document.querySelector(\".hero\").classList.add(\"lit\"));\n  ['art4','art5','art6'].forEach(id=>{ const a=document.getElementById(id); requestAnimationFrame(()=>setTimeout(()=>a.classList.add('in'), reduce?0:120)); });\n  // v4 + v6: the stamps follow the mouse gently (depth)\n  const heroEl = document.querySelector('.hero'), par = [document.getElementById('art4'), document.getElementById('art6')];\n  if(!reduce && matchMedia('(pointer:fine)').matches) heroEl.addEventListener('pointermove', e=>{ const r=heroEl.getBoundingClientRect();\n    const mx=((e.clientX-r.left)/r.width-.5)*2, my=((e.clientY-r.top)/r.height-.5)*2;\n    par.forEach(a=>{ a.style.setProperty('--mx',mx.toFixed(3)); a.style.setProperty('--my',my.toFixed(3)); }); });\n  // v5: one stamp turns over every couple of seconds\n  if(!reduce && document.documentElement.dataset.v==='5'){ const tiles=[...document.querySelectorAll('.tile')]; let last=-1;\n    setInterval(()=>{ let i; do{ i=Math.floor(Math.random()*tiles.length);}while(i===last); last=i; tiles[i].classList.toggle('flip'); }, 1600); }\n  // ההדר, התפריט בנייד והפס התחתון: app/_shared/ChromeScripts.tsx (משותף לכל העמודים)\n  // who / when / how: the three shapes open one after another when the part comes into view\n  (function(){\n    const box = document.getElementById('who3'); if(!box) return;\n    const sts = box.querySelectorAll('.w3-st');\n    if (reduce) { sts.forEach(s => s.classList.add('on')); return; }\n    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { sts.forEach(s => s.classList.add('on')); o.disconnect(); } }, { threshold: .35 }).observe(box);\n  })();\n  // letters: a strip that keeps moving to the right; arrows move it one letter, the middle button stops it\n  (function(){\n    const mq = document.querySelector('.letters .mq'), row = mq && mq.querySelector('.mq-row');\n    if(!row) return;\n    const pauseBtn = document.querySelector('.letters .mq-pause');\n    let off = 0, last = 0, stopped = reduce, hover = false, seen = false, anim = null;\n    const speed = 32; // px per second\n    const setW = () => row.scrollWidth / 2;\n    const step = () => { const l = row.querySelector('.letter'); return l ? l.offsetWidth + 18 : 300; };\n    const draw = () => { const w = setW(); const x = ((off % w) + w) % w; row.style.transform = 'translateX(' + x + 'px)'; };\n    const setPaused = p => { stopped = p; pauseBtn.setAttribute('aria-pressed', String(p)); pauseBtn.setAttribute('aria-label', p ? 'הפעלת התנועה' : 'עצירת התנועה'); };\n    setPaused(stopped);\n    pauseBtn.addEventListener('click', () => setPaused(!stopped));\n    document.querySelectorAll('.letters .track-nav [data-dir]').forEach(b => b.addEventListener('click', () => {\n      const to = (anim ? anim.to : off) + Number(b.dataset.dir) * step();\n      anim = reduce ? null : { from: off, to: to, t0: performance.now() };\n      if (reduce) { off = to; draw(); }\n    }));\n    mq.addEventListener('mouseenter', () => hover = true);\n    mq.addEventListener('mouseleave', () => hover = false);\n    new IntersectionObserver(es => { seen = es[0].isIntersecting; }).observe(mq);\n    const tick = now => {\n      const dt = last ? Math.min(now - last, 64) / 1000 : 0; last = now;\n      if (anim) {\n        const k = Math.min((now - anim.t0) / 600, 1), e = 1 - Math.pow(1 - k, 3);\n        off = anim.from + (anim.to - anim.from) * e;\n        if (k === 1) anim = null;\n        draw();\n      } else if (seen && !stopped && !hover) { off += speed * dt; draw(); }\n      requestAnimationFrame(tick);\n    };\n    draw(); requestAnimationFrame(tick);\n  })();\n  // hero shapes: drift a little with the scroll\n  (function(){\n    if (reduce) return;\n    const secs = [...document.querySelectorAll('.hero')];\n    let raf = 0;\n    const upd = () => { raf = 0; const h = innerHeight;\n      secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > h) return;\n        s.style.setProperty('--p', ((r.top + r.height / 2 - h / 2) / h).toFixed(3)); }); };\n    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });\n    upd();\n  })();\n  // volunteer form: checks the fields, then opens an email to the association with everything filled in\n  const f = document.getElementById('vol-form'), msg = f.querySelector('.form-msg');\n  f.addEventListener('submit', e=>{ e.preventDefault();\n    f.querySelectorAll('[aria-invalid]').forEach(i=>i.removeAttribute('aria-invalid'));\n    const lab = i => (i.labels[0].querySelector('span')||i.labels[0]).textContent.trim();\n    let bad = [...f.querySelectorAll('input[required]:not([type=checkbox])')].find(i=>!i.value.trim());\n    let why = bad ? 'חסר ' + lab(bad) : '';\n    const mail = f.querySelector('#f-mail');\n    if(!bad && !/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(mail.value.trim())){ bad = mail; why = 'כתובת המייל לא נראית תקינה'; }\n    const ok = f.querySelector('#f-consent');\n    if(!bad && !ok.checked){ bad = ok; why = 'צריך לאשר את מדיניות הפרטיות'; }\n    if(bad){ msg.textContent = why + '. אפשר להשלים ולשלוח שוב'; bad.setAttribute('aria-invalid','true'); bad.focus(); return; }\n    const v = id => f.querySelector(id).value.trim();\n    const help = [...f.querySelectorAll('input[name=help]:checked')].map(c=>c.nextElementSibling.textContent.trim()).join(', ') || '-';\n    const lines = [\n      lab(f.querySelector('#f-name')) + ': ' + v('#f-name'),\n      lab(f.querySelector('#f-phone')) + ': ' + v('#f-phone'),\n      lab(mail) + ': ' + v('#f-mail'),\n      f.querySelector('label[for=f-as]').textContent.trim() + ' ' + v('#f-as'),\n      f.querySelector('.choice legend').textContent.trim() + ': ' + help,\n      f.querySelector('label[for=f-notes]').textContent.trim() + ': ' + (v('#f-notes') || '-')\n    ];\n    location.href = 'mailto:' + f.dataset.to + '?subject=' + encodeURIComponent('הצטרפות למתנדבים - ' + v('#f-name')) + '&body=' + encodeURIComponent(lines.join('\\n'));\n    msg.textContent = 'פתחנו לכם מייל מוכן עם הפרטים. נשאר רק ללחוץ שליחה, ונחזור אליכם לפני החלוקה הבאה'; });\n})();\n", "\n/* ?f=2 · המשפט מתחיל ב-30% ומתמלא מילה אחרי מילה כשמגיעים אליו */\n(function(){\n  var p=document.querySelector('.fx2 .fsent'); if(!p) return;\n  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;\n  var units=[];\n  (function wrap(n){\n    [].slice.call(n.childNodes).forEach(function(c){\n      if(c.nodeType===3){\n        var f=document.createDocumentFragment();\n        c.textContent.split(/(\\s+)/).forEach(function(t){\n          if(!t) return;\n          if(/^\\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}\n          var s=document.createElement('span');s.className='wd';s.textContent=t;f.appendChild(s);units.push(s);\n        });\n        n.replaceChild(f,c);\n      } else if(c.tagName==='B'){c.classList.add('wd');units.push(c)}\n      else wrap(c);\n    });\n  })(p);\n  p.classList.add('fading');\n  var io=new IntersectionObserver(function(es){\n    if(!es[0].isIntersecting) return; io.disconnect();\n    var t0=performance.now(),i=0;\n    (function tick(){\n      var now=performance.now()-t0;\n      while(i<units.length&&i*110<=now){units[i].classList.add('on');i++}\n      if(i<units.length) setTimeout(tick,30);\n    })();\n  },{threshold:.5});\n  io.observe(p);\n})();\n", "/* סרט נע לתמונות האינסטגרם */(function(){var ig=document.querySelector(\".follow .ig\");if(!ig)return;var run=document.createElement(\"div\");run.className=\"ig-run\";var items=[].slice.call(ig.children);items.forEach(function(a){run.appendChild(a)});items.forEach(function(a){var c=a.cloneNode(true);c.classList.add(\"cl\");c.setAttribute(\"aria-hidden\",\"true\");c.tabIndex=-1;run.appendChild(c)});ig.appendChild(run);function fit(){var on=ig.classList.contains(\"mq\");var w=on?run.scrollWidth/2:run.scrollWidth;var need=w>ig.clientWidth-8;if(need!==on){ig.classList.toggle(\"mq\",need);w=need?run.scrollWidth/2:run.scrollWidth}if(need)ig.style.setProperty(\"--dur\",Math.round(w/45)+\"s\")}fit();addEventListener(\"resize\",fit);addEventListener(\"load\",fit)})()", "/* עץ הגלריה בטלפון: פותחים במרכז העץ */(function(){var s=document.querySelector(\".tx1 .tree-sc,.tx2 .tree-sc\");if(!s)return;function c(){var d=s.scrollWidth-s.clientWidth;if(d>0)s.scrollLeft=getComputedStyle(s).direction===\"rtl\"?-d/2:d/2}c();addEventListener(\"load\",c)})()", "/* עץ בצורת הסמל (?t=2): ענפים מתחדדים לפי קו שלד, והתמונות נתלות על הענף */(function(){var t=document.querySelector(\".tx2 .tree\");if(!t)return;var svg=t.querySelector(\".tr2\"),g=svg.querySelector(\"g\"),ns=\"http://www.w3.org/2000/svg\";[].forEach.call(svg.querySelectorAll(\".sk\"),function(p){var L=p.getTotalLength(),w0=+p.dataset.w,N=80,a=[],b=[];for(var i=0;i<=N;i++){var s=i/N,q=p.getPointAtLength(L*s),q2=p.getPointAtLength(Math.min(L,L*s+1)),q1=p.getPointAtLength(Math.max(0,L*s-1)),dx=q2.x-q1.x,dy=q2.y-q1.y,d=Math.hypot(dx,dy)||1,w=w0*Math.pow(1-s,.85)/2+(i==N?0:.6);a.push((q.x-dy/d*w).toFixed(1)+\" \"+(q.y+dx/d*w).toFixed(1));b.unshift((q.x+dy/d*w).toFixed(1)+\" \"+(q.y-dx/d*w).toFixed(1))}var f=document.createElementNS(ns,\"path\");f.setAttribute(\"class\",\"tp\");f.setAttribute(\"d\",\"M\"+a.join(\" L\")+\" L\"+b.join(\" L\")+\"Z\");g.appendChild(f)});var pos={\"lowL\":[\"L\",10.5],\"highL\":[\"L\",28],\"top\":[\"R\",60],\"highR\":[\"R\",71],\"lowR\":[\"R\",90]},len={\"lowL\":\"4cqw\",\"highL\":\"2.5cqw\",\"top\":\"3cqw\",\"highR\":\"2.5cqw\",\"lowR\":\"4cqw\"};[].forEach.call(t.querySelectorAll(\".hang\"),function(h){var o=pos[h.dataset.b],p=svg.querySelector('.sk[data-b=\"'+o[0]+'\"]'),x=o[1]*10,L=p.getTotalLength(),best=null;for(var i=0;i<=400;i++){var q=p.getPointAtLength(L*i/400);if(!best||Math.abs(q.x-x)<Math.abs(best.x-x))best=q}h.style.setProperty(\"--x\",o[1]);h.style.setProperty(\"--y\",(best.y/6.5).toFixed(1));h.style.setProperty(\"--l\",len[h.dataset.b])})})()"];
export const title = "קבוצת שורשים · שובר לחג וזר פרחים, למי שלבד";
export const description = "עמותת קבוצת שורשים מביאה לקשישים עריריים, לניצולי שואה ולמשפחות מהקהילה האתיופית בתל אביב-יפו שובר מזון וזר פרחים בכל חג. 100% מהתרומה מגיעים אליהם, עם זיכוי לפי סעיף 46.";
