// עריכת התוכן: חברי העמותה, גלריה ופרטי העמותה + מעבר בין האזורים (טאבים).
// כל טקסט נכנס לעמוד עם textContent / value בלבד.
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids) if (k !== null && k !== undefined && k !== false) n.append(k);
    return n;
  };
  const preview = (p) => (p ? "/api/admin/file?path=" + encodeURIComponent(p) : "");
  const msgOf = (name) => $(`[data-msg="${name}"]`);
  const say = (node, text, err = false) => { if (!node) return; node.textContent = text; node.classList.toggle("err", err); };

  /* ---------- מעבר בין אזורים ---------- */
  const VIEWS = ["leads", "members", "gallery", "site", "pages"];
  function route() {
    const hash = location.hash.slice(1);
    const v = hash.startsWith("pages/") ? "pages" : VIEWS.includes(hash) ? hash : "leads";
    $$(".view").forEach((s) => (s.hidden = s.dataset.view !== v));
    $$(".tabs a").forEach((a) => (a.dataset.view === v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    if (v === "members") load("people");
    if (v === "gallery") load("gallery");
    if (v === "site") load("site");
    if (v === "pages") pagesRoute(hash);
  }
  window.addEventListener("hashchange", () => { route(); $("#main").focus(); });

  /* ---------- טעינה ושמירה ---------- */
  const files = { people: null, gallery: null, site: null }; // { data, sha, saved, dirty }

  async function api(path, opts = {}) {
    const res = await fetch(path, { credentials: "same-origin", ...opts });
    if (res.status === 401) { location.reload(); throw new Error("auth"); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { const e = new Error(data.error || res.statusText); e.data = data; e.status = res.status; throw e; }
    return data;
  }

  async function load(name, force = false) {
    if (files[name] && !force) return render(name);
    say(msgOf(name), "טוען...");
    try {
      const { data, sha } = await api("/api/admin/content/" + name);
      files[name] = { data, sha, saved: JSON.stringify(data), dirty: false };
      say(msgOf(name), "");
      render(name);
    } catch (e) {
      if (e.message !== "auth") say(msgOf(name), "לא הצלחנו לטעון. נסו לרענן את העמוד.", true);
    }
  }

  function changed(name) {
    const f = files[name];
    f.dirty = JSON.stringify(f.data) !== f.saved;
    const bar = $(`.savebar[data-for="${name}"]`);
    if (bar) bar.hidden = !f.dirty;
    render(name);
  }

  async function save(name) {
    const f = files[name];
    if (!f) return;
    const problems = check(name, f.data);
    if (problems.length) return say(msgOf(name), "לפני השמירה: " + problems.join(" · "), true);
    say(msgOf(name), "שומר...");
    try {
      const res = await api("/api/admin/content/" + name, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: f.data, sha: f.sha }),
      });
      files[name] = { data: res.data, sha: res.sha, saved: JSON.stringify(res.data), dirty: false };
      const bar = $(`.savebar[data-for="${name}"]`);
      if (bar) bar.hidden = true;
      render(name);
      say(msgOf(name), "נשמר. השינוי יופיע באתר תוך כ-2 דקות.");
    } catch (e) {
      if (e.message === "auth") return;
      if (e.status === 409) say(msgOf(name), "מישהו אחר שמר שינויים בינתיים. העתיקו את מה ששיניתם, רעננו את העמוד ונסו שוב.", true);
      else if (e.status === 422) say(msgOf(name), "יש שדות לתקן: " + (e.data?.errors || []).join(" · "), true);
      else say(msgOf(name), "השמירה נכשלה. נסו שוב בעוד רגע.", true);
    }
  }

  function check(name, data) {
    const out = [];
    if (name === "people") data.people.forEach((p, i) => { if (!p.name?.trim()) out.push(`לחבר/ה מספר ${i + 1} חסר שם`); });
    if (name === "gallery") {
      const missing = data.photos.filter((p) => !p.alt?.trim()).length;
      if (missing) out.push(`ל-${missing} תמונות חסר תיאור לנגישות`);
    }
    return out;
  }

  $$("[data-save]").forEach((b) => b.addEventListener("click", () => save(b.dataset.save)));
  $$("[data-discard]").forEach((b) => b.addEventListener("click", () => {
    const f = files[b.dataset.discard];
    if (!f || !confirm("לבטל את כל השינויים שלא נשמרו?")) return;
    f.data = JSON.parse(f.saved);
    changed(b.dataset.discard);
    say(msgOf(b.dataset.discard), "השינויים בוטלו.");
  }));
  window.addEventListener("beforeunload", (e) => {
    if (Object.values(files).some((f) => f?.dirty)) { e.preventDefault(); e.returnValue = ""; }
  });

  /* ---------- תמונות: הקטנה בדפדפן והעלאה ---------- */
  // SVG (לוגו) מצויר לתמונה רגילה: לא שומרים SVG באתר, כי הוא יכול להכיל קוד
  // הפרופורציות נלקחות מה-viewBox (או מ-width/height), והקובץ מצויר בדיוק בגודל היעד, כדי שלא ייחתך
  async function loadSvg(file, max) {
    const doc = new DOMParser().parseFromString(await file.text(), "image/svg+xml");
    const svg = doc.documentElement;
    if (svg.nodeName.toLowerCase() !== "svg") throw new Error("לא הצלחנו לקרוא את קובץ ה-SVG.");
    const vb = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
    let w = vb.length === 4 ? vb[2] : parseFloat(svg.getAttribute("width"));
    let h = vb.length === 4 ? vb[3] : parseFloat(svg.getAttribute("height"));
    if (!(w > 0 && h > 0)) throw new Error("בקובץ ה-SVG חסר גודל (viewBox). נסו לייצא אותו שוב, או להעלות PNG.");
    if (vb.length !== 4) svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const r = max / Math.max(w, h);
    w = Math.round(w * r); h = Math.round(h * r);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } catch {
      throw new Error("לא הצלחנו לקרוא את קובץ ה-SVG.");
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }

  async function prepareImage(file, { max, square, logo }) {
    const types = logo ? /^image\/(jpeg|png|webp|svg\+xml)$/ : /^image\/(jpeg|png|webp)$/;
    if (!types.test(file.type)) throw new Error(logo ? "סוג קובץ לא נתמך. אפשר PNG, SVG, WebP או JPG." : "סוג קובץ לא נתמך. אפשר JPG, PNG או WebP.");
    const svg = file.type === "image/svg+xml";
    const bmp = svg ? await loadSvg(file, max) : await createImageBitmap(file, { imageOrientation: "from-image" });
    let sx = 0, sy = 0, sw = bmp.naturalWidth || bmp.width, sh = bmp.naturalHeight || bmp.height;
    if (!sw || !sh) throw new Error("לא הצלחנו לקרוא את גודל התמונה.");
    if (square) { const s = Math.min(sw, sh); sx = (sw - s) / 2; sy = (sh - s) / 2; sw = sh = s; }
    // SVG אפשר להגדיל בלי לאבד חדות
    const r = svg ? max / Math.max(sw, sh) : Math.min(1, max / Math.max(sw, sh));
    const w = Math.round(sw * r), h = Math.round(sh * r);
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    c.getContext("2d").drawImage(bmp, sx, sy, sw, sh, 0, 0, w, h);
    let q = 0.82, blob;
    for (;;) {
      blob = await new Promise((res) => c.toBlob(res, "image/webp", q));
      if (!blob || blob.type !== "image/webp") blob = await new Promise((res) => c.toBlob(res, logo ? "image/png" : "image/jpeg", q));
      if (blob.size <= 1_400_000 || q < 0.45) break;
      q -= 0.12;
    }
    if (blob.size > 1_400_000) throw new Error("התמונה גדולה מדי גם אחרי הקטנה.");
    const b64 = await new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(String(fr.result).split(",")[1]);
      fr.onerror = rej;
      fr.readAsDataURL(blob);
    });
    return { b64, width: w, height: h };
  }

  async function upload(kind, file) {
    const opts = kind === "member" ? { max: 600, square: true } : kind === "logo" ? { max: 800, logo: true } : { max: 1600 };
    const img = await prepareImage(file, opts);
    const res = await api("/api/admin/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, content: img.b64 }),
    });
    return { path: res.path, width: img.width, height: img.height };
  }

  /* ---------- מגירת עריכה ---------- */
  let onSubmit = null;
  function openEditor(title, fields, values, submit) {
    $("#e-title").textContent = title;
    const box = $("#e-fields");
    box.replaceChildren();
    const state = { ...values };
    for (const f of fields) box.append(fieldNode(f, state));
    say($("#e-msg"), "");
    onSubmit = () => {
      for (const f of fields) if (f.required && !String(state[f.key] || "").trim()) return say($("#e-msg"), `חסר: ${f.label}`, true);
      submit(state);
      $("#editor").close();
    };
    $("#editor").showModal();
  }
  $("#e-form").addEventListener("submit", (e) => { e.preventDefault(); onSubmit?.(); });
  $("#e-cancel").addEventListener("click", () => $("#editor").close());

  function fieldNode(f, state) {
    const id = "e-" + f.key;
    const label = el("span", { text: f.label + (f.required ? " *" : "") });
    if (f.type === "photo") {
      const img = el("img", { alt: "", src: preview(state[f.key]) || undefined });
      if (!state[f.key]) img.hidden = true;
      const status = el("span", { class: "hint", role: "status" });
      const input = el("input", { type: "file", accept: f.kind === "logo" ? "image/png,image/svg+xml,image/webp,image/jpeg" : "image/jpeg,image/png,image/webp", id, class: "sr" });
      const pick = el("label", { class: "btn btn-ghost", for: id }, state[f.key] ? "החלפת תמונה" : "העלאת תמונה", input);
      const remove = el("button", { type: "button", class: "btn btn-ghost", text: "הסרת התמונה", hidden: !state[f.key] || undefined });
      input.addEventListener("change", async () => {
        const file = input.files[0];
        if (!file) return;
        status.textContent = "מעלה...";
        try {
          const up = await upload(f.kind, file);
          state[f.key] = up.path;
          if (f.onUpload) f.onUpload(state, up);
          img.src = URL.createObjectURL(file);
          img.hidden = false;
          remove.hidden = false;
          pick.firstChild.textContent = "החלפת תמונה";
          status.textContent = "הועלתה.";
        } catch (e) {
          status.textContent = e.message && !/^[a-z_]+$/.test(e.message) ? e.message : "ההעלאה נכשלה.";
        }
        input.value = "";
      });
      remove.addEventListener("click", () => { state[f.key] = ""; img.hidden = true; remove.hidden = true; pick.firstChild.textContent = "העלאת תמונה"; });
      const box = "photo-field" + (f.kind === "logo" ? " logo-field" + (f.dark ? " on-dark" : "") : "");
      return el("div", { class: "f" + (f.kind === "logo" ? " wide" : "") }, label, el("div", { class: box }, img, pick, remove), f.hint && el("span", { class: "hint", text: f.hint }), status);
    }
    let input;
    if (f.type === "textarea") input = el("textarea", { id, rows: f.rows || 5 });
    else if (f.type === "select") input = el("select", { id }, ...f.options.map(([v, t]) => el("option", { value: v, text: t })));
    else input = el("input", { id, type: f.inputType || "text", class: f.ltr ? "ltr-input" : undefined, dir: f.ltr ? "ltr" : undefined, autocomplete: "off" });
    input.value = state[f.key] ?? "";
    if (f.required) input.required = true;
    if (f.max) input.maxLength = f.max;
    input.addEventListener("input", () => (state[f.key] = input.value));
    return el("label", { class: "f" + (f.wide ? " wide" : ""), for: id }, label, input, f.hint && el("span", { class: "hint", text: f.hint }));
  }

  /* ---------- פעולות על רשימה ---------- */
  function actions(name, list, i, title, edit) {
    const move = (d) => { const [x] = list.splice(i, 1); list.splice(i + d, 0, x); changed(name); };
    return el("div", { class: "item-actions" },
      el("button", { type: "button", text: "↑", "aria-label": `הזזה למעלה: ${title}`, disabled: i === 0, onclick: () => move(-1) }),
      el("button", { type: "button", text: "↓", "aria-label": `הזזה למטה: ${title}`, disabled: i === list.length - 1, onclick: () => move(1) }),
      el("button", { type: "button", text: "עריכה", "aria-label": `עריכה: ${title}`, onclick: edit }),
      el("button", { type: "button", class: "del", text: "מחיקה", "aria-label": `מחיקה: ${title}`, onclick: () => {
        if (!confirm(`למחוק את "${title}"? המחיקה תיכנס לתוקף אחרי "שמירה ופרסום".`)) return;
        list.splice(i, 1); changed(name);
      } }),
    );
  }

  /* ---------- חברי העמותה ---------- */
  const MEMBER_FIELDS = [
    { key: "name", label: "שם", required: true, max: 80 },
    { key: "role", label: "תפקיד בעמותה", hint: 'למשל: יו"ר העמותה. משאירים ריק אם אין.', max: 80 },
    { key: "photo", label: "תמונה", type: "photo", kind: "member", hint: "התמונה נחתכת לריבוע מהמרכז." },
    { key: "bio", label: "על עצמי", type: "textarea", rows: 7, hint: "שורה ריקה מתחילה פסקה חדשה.", max: 3000 },
    { key: "name_en", label: "שם באנגלית", ltr: true, max: 80 },
    { key: "bio_en", label: "על עצמי באנגלית", type: "textarea", rows: 5, max: 3000 },
  ];

  function renderPeople() {
    const list = files.people.data.people;
    const ol = $("#m-list");
    ol.replaceChildren(...list.map((p, i) => {
      const edit = () => openEditor(`עריכה: ${p.name || "חבר/ה"}`, MEMBER_FIELDS, p, (v) => { list[i] = clean(v); changed("people"); });
      return el("li", { class: "item" },
        p.photo ? el("img", { src: preview(p.photo), alt: "", loading: "lazy" }) : el("span", { class: "ph", "aria-hidden": "true", text: (p.name || "?").charAt(0) }),
        el("div", { class: "item-body" },
          el("div", { class: "item-title", text: p.name || "(ללא שם)" }),
          el("div", { class: "item-sub", text: p.role || (p.bio || "").slice(0, 90) }),
          !p.bio?.trim() && el("div", { class: "item-warn", text: "חסר טקסט על עצמי" })),
        actions("people", list, i, p.name || "ללא שם", edit));
    }));
  }
  $("#m-add").addEventListener("click", async () => {
    await load("people");
    openEditor("חבר/ת עמותה חדש/ה", MEMBER_FIELDS, { name: "", role: "", photo: "", bio: "" }, (v) => {
      files.people.data.people.push(clean(v));
      changed("people");
    });
  });

  /* ---------- גלריה ---------- */
  const PHOTO_FIELDS = [
    { key: "image", label: "תמונה", type: "photo", kind: "gallery", required: true,
      onUpload: (s, up) => { s.width = up.width; s.height = up.height; s.orientation = up.height > up.width ? "portrait" : "landscape"; } },
    { key: "alt", label: "תיאור התמונה (לנגישות)", required: true, max: 300, hint: "מה רואים בתמונה, במשפט אחד. למשל: מתנדבת מגישה זר פרחים לקשישה." },
    { key: "caption", label: "תגית קצרה", max: 60, hint: "2-3 מילים, למשל: ורדים לחג." },
    { key: "credit", label: "שם הצלם", max: 80, hint: "רק אם יש סימן מים של הצלם על התמונה." },
  ];

  function renderGallery() {
    const list = files.gallery.data.photos;
    $("#g-list").replaceChildren(...list.map((p, i) => {
      const edit = () => openEditor("עריכת תמונה", PHOTO_FIELDS, p, (v) => { list[i] = clean(v); changed("gallery"); });
      return el("li", { class: "item" },
        el("img", { src: preview(p.image), alt: p.alt || "", loading: "lazy" }),
        el("div", { class: "item-body" },
          el("div", { class: "item-title", text: p.caption || "(בלי תגית)" }),
          el("div", { class: "item-sub", text: p.credit ? `צילום: ${p.credit}` : "" }),
          !p.alt?.trim() && el("div", { class: "item-warn", text: "חסר תיאור לנגישות" })),
        actions("gallery", list, i, p.caption || `תמונה ${i + 1}`, edit));
    }));
  }
  $("#g-add").addEventListener("change", async (e) => {
    await load("gallery");
    const picked = [...e.target.files];
    e.target.value = "";
    const msg = msgOf("gallery");
    let done = 0;
    for (const file of picked) {
      say(msg, `מעלה ${done + 1} מתוך ${picked.length}...`);
      try {
        const up = await upload("gallery", file);
        files.gallery.data.photos.unshift({
          image: up.path, alt: "", caption: "", credit: "",
          orientation: up.height > up.width ? "portrait" : "landscape", width: up.width, height: up.height,
        });
        done++;
        changed("gallery");
      } catch (err) {
        say(msg, `"${file.name}": ${err.message && !/^[a-z_]+$/.test(err.message) ? err.message : "ההעלאה נכשלה"}`, true);
        return;
      }
    }
    say(msg, `הועלו ${done} תמונות והן בראש הרשימה. הוסיפו לכל אחת תיאור לנגישות, ואז "שמירה ופרסום".`);
  });

  /* ---------- פרטי העמותה ---------- */
  const SITE_FIELDS = [
    { key: "name", label: "שם העמותה", required: true },
    { key: "tagline", label: "סלוגן" },
    { key: "about_short", label: "משפט קצר על העמותה (בפוטר)", type: "textarea", rows: 3, wide: true, max: 400 },
    { key: "phone", label: "טלפון", required: true, ltr: true, inputType: "tel" },
    { key: "email", label: "מייל", required: true, ltr: true, inputType: "email" },
    { key: "address", label: "כתובת", wide: true },
    { key: "whatsapp_chat", label: "קישור לשיחת וואטסאפ", ltr: true, hint: "https://wa.me/972..." },
    { key: "whatsapp_group", label: "קישור לקבוצת הוואטסאפ למתנדבים", ltr: true },
    { key: "instagram", label: "אינסטגרם", ltr: true },
    { key: "facebook", label: "פייסבוק", ltr: true },
    { key: "youtube", label: "יוטיוב", ltr: true },
    { key: "linkedin", label: "לינקדאין", ltr: true },
    { key: "registration", label: "מספר עמותה", ltr: true },
    { key: "copyright", label: "שורת זכויות יוצרים", wide: true },
    { key: "logo_light", label: "לוגו על רקע בהיר", type: "photo", kind: "logo", dark: false,
      hint: "מוצג בראש העמוד. כדאי קובץ PNG או SVG עם רקע שקוף. בלי קובץ: הלוגו המקורי של האתר." },
    { key: "logo_dark", label: "לוגו על רקע כהה", type: "photo", kind: "logo", dark: true,
      hint: "מוצג בפוטר ובראש העמוד מעל אזורים כהים. בלי קובץ: הלוגו לרקע בהיר, ואם גם הוא ריק, המקורי." },
  ];
  let siteRendered = false;
  function renderSite() {
    if (siteRendered) return;
    siteRendered = true;
    const state = files.site.data;
    $("#site-fields").replaceChildren(...SITE_FIELDS.map((f) => fieldNode(f, state)));
  }
  $("#site-form").addEventListener("submit", (e) => {
    e.preventDefault();
    for (const f of SITE_FIELDS) if (f.required && !String(files.site?.data[f.key] || "").trim()) return say(msgOf("site"), `חסר: ${f.label}`, true);
    save("site");
  });

  /* ---------- עמודים: עריכה על העמוד עצמו ---------- */
  // העמוד האמיתי נטען במסגרת עם ?edit. רכיב באתר (app/_shared/EditBridge.tsx) מסמן את הטקסטים לעריכה
  // ומדווח על כל שינוי. כאן שומרים, מבטלים ומחזירים פעולות. אותם טקסטים נערכים גם ברשימה בצד.
  const P = "shorashim-edit:";
  const frame = $("#pe-frame");
  let pagesInfo = null;
  let pe = null; // { name, page, ready, hist, fut, lastKey, lastAt }
  let helloTimer = null;
  const siteOrigin = () => { try { return new URL(pagesInfo.site).origin; } catch { return ""; } };

  async function pagesRoute(hash) {
    if (!pagesInfo) {
      try { pagesInfo = await api("/api/admin/pages"); }
      catch (e) { if (e.message !== "auth") say($("#pe-msg"), "לא הצלחנו לטעון את רשימת העמודים.", true); return; }
    }
    const slug = hash.startsWith("pages/") ? hash.slice(6) : "";
    const page = pagesInfo.pages.find((p) => p.slug === slug);
    if (page) openPage(page);
    else showPageList();
  }

  function showPageList() {
    $("#pe").hidden = true;
    $("#pg-list-wrap").hidden = false;
    $("#pg-list").replaceChildren(...pagesInfo.pages.map((p) => {
      const dirty = files["pages/" + p.slug]?.dirty;
      return el("li", { class: "item" },
        el("div", { class: "item-body" },
          el("div", { class: "item-title", text: p.label }),
          dirty && el("div", { class: "item-warn", text: "יש שינויים שלא נשמרו" })),
        el("a", { class: "btn", href: "#pages/" + p.slug, text: "עריכה", "aria-label": `עריכה: ${p.label}` }));
    }));
    if (!pagesInfo.site) say($("#pe-msg"), "כתובת האתר (SITE_URL) לא מוגדרת, ולכן אי אפשר להציג את העמודים.", true);
  }

  async function openPage(page) {
    const name = "pages/" + page.slug;
    if (pe?.name !== name) {
      pe = { name, page, ready: false, hist: [], fut: [], lastKey: null, lastAt: 0 };
      $("#pe-fields").replaceChildren();
      $("#pe-fields").dataset.for = "";
    }
    $("#pg-list-wrap").hidden = true;
    $("#pe").hidden = false;
    $("#pe-title").textContent = page.label;
    $("#pe-msg").dataset.msg = name;
    await load(name);
    // עמוד שאין לו כתובת להצגה (למשל עמוד שגיאה): עורכים רק מהרשימה
    $("#pe-stage").hidden = !page.preview;
    if (!page.preview) {
      frame.removeAttribute("src");
      return say($("#pe-msg"), "את העמוד הזה אי אפשר להציג כאן. עורכים את הטקסטים ברשימה.");
    }
    const src = pagesInfo.site + page.preview + "?edit=1";
    if (frame.getAttribute("src") !== src) {
      pe.ready = false;
      say($("#pe-msg"), "טוען את העמוד...");
      frame.src = src;
    }
  }

  // לחיצת יד עם העמוד: שולחים "שלום" עד שהוא עונה (בפיתוח העמוד לפעמים נבנה כמה שניות)
  frame.addEventListener("load", () => {
    if (!pe || !frame.getAttribute("src")) return;
    pe.ready = false;
    clearInterval(helloTimer);
    let tries = 0;
    helloTimer = setInterval(() => {
      if (!pe || pe.ready) return clearInterval(helloTimer);
      if (++tries > 50) {
        clearInterval(helloTimer);
        return say($("#pe-msg"), "העמוד לא נפתח במצב עריכה. אפשר לערוך את הטקסטים ברשימה בצד.", true);
      }
      frame.contentWindow?.postMessage({ type: P + "hello" }, siteOrigin());
    }, 300);
  });

  window.addEventListener("message", (ev) => {
    if (!pe || ev.source !== frame.contentWindow || ev.origin !== siteOrigin()) return;
    const d = ev.data;
    if (!d || typeof d.type !== "string" || !d.type.startsWith(P)) return;
    if (d.type === P + "ready") {
      pe.ready = true;
      clearInterval(helloTimer);
      say($("#pe-msg"), "לוחצים על טקסט בעמוד ומקלידים. השינויים נשמרים רק בלחיצה על \"שמירה ופרסום באתר\".");
      pushToFrame();
    }
    const key = typeof d.key === "string" && d.key.startsWith(pe.page.slug + ":") ? d.key.slice(pe.page.slug.length + 1) : null;
    if (d.type === P + "change" && key && typeof d.value === "string") setText(key, d.value);
    if (d.type === P + "select" && key) highlight(key);
  });

  function pushToFrame() {
    const f = files[pe?.name];
    if (!pe?.ready || !f) return;
    const texts = {};
    for (const [k, v] of Object.entries(f.data.fields)) texts[`${pe.page.slug}:${k}`] = v.text;
    frame.contentWindow?.postMessage({ type: P + "apply", texts }, siteOrigin());
  }

  function setText(key, value) {
    const f = files[pe.name];
    if (!f?.data.fields?.[key] || f.data.fields[key].text === value) return;
    const now = Date.now();
    // הקלדה רצופה באותו שדה = פעולה אחת לביטול
    if (pe.lastKey !== key || now - pe.lastAt > 1500) {
      pe.hist.push(JSON.stringify(f.data));
      if (pe.hist.length > 100) pe.hist.shift();
      pe.fut = [];
    }
    pe.lastKey = key;
    pe.lastAt = now;
    f.data.fields[key].text = value;
    changed(pe.name);
  }

  function restore(snapshot) {
    files[pe.name].data = JSON.parse(snapshot);
    pe.lastKey = null;
    changed(pe.name);
  }
  $("#pe-undo").addEventListener("click", () => {
    if (!pe?.hist.length) return;
    pe.fut.push(JSON.stringify(files[pe.name].data));
    restore(pe.hist.pop());
  });
  $("#pe-redo").addEventListener("click", () => {
    if (!pe?.fut.length) return;
    pe.hist.push(JSON.stringify(files[pe.name].data));
    restore(pe.fut.pop());
  });
  document.addEventListener("keydown", (e) => {
    if (!pe || $("#pe").hidden || !(e.ctrlKey || e.metaKey) || e.target.closest?.("input, textarea")) return;
    if (e.key.toLowerCase() === "z") { e.preventDefault(); $(e.shiftKey ? "#pe-redo" : "#pe-undo").click(); }
    if (e.key.toLowerCase() === "y") { e.preventDefault(); $("#pe-redo").click(); }
  });
  $("#pe-discard").addEventListener("click", () => {
    const f = files[pe?.name];
    if (!f || !confirm("לבטל את כל השינויים שלא נשמרו בעמוד הזה?")) return;
    pe.hist = [];
    pe.fut = [];
    restore(f.saved);
    say($("#pe-msg"), "השינויים בוטלו.");
  });
  $("#pe-save").addEventListener("click", () => pe && save(pe.name));
  $("#pe-back").addEventListener("click", () => { location.hash = "#pages"; });
  $$("[data-device]").forEach((b) => b.addEventListener("click", () => {
    $("#pe-stage").dataset.device = b.dataset.device;
    $$("[data-device]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));

  function highlight(key) {
    $$("#pe-fields .f").forEach((n) => n.classList.toggle("is-active", n.dataset.key === key));
    $(`#pe-fields .f[data-key="${CSS.escape(key)}"]`)?.scrollIntoView({ block: "nearest" });
  }

  function renderPage(name) {
    if (!pe || pe.name !== name) return;
    const f = files[name];
    const box = $("#pe-fields");
    if (box.dataset.for !== name) {
      box.dataset.for = name;
      let group = null;
      box.replaceChildren(...Object.entries(f.data.fields).flatMap(([key, fld]) => {
        const id = "pf-" + key;
        const max = fld.max || 600;
        const input = max > 120 ? el("textarea", { id, rows: 4, maxlength: max }) : el("input", { id, type: "text", maxlength: max, autocomplete: "off" });
        input.addEventListener("input", () => setText(key, input.value.replace(/\s+/g, " ")));
        input.addEventListener("focus", () => highlight(key));
        const out = [];
        if (fld.group && fld.group !== group) out.push(el("h3", { class: "pe-group-title", text: fld.group }));
        group = fld.group || group;
        out.push(el("label", { class: "f", for: id, "data-key": key },
          el("span", {}, fld.label, " ", el("span", { class: "count", "data-count": key })),
          input));
        return out;
      }));
    }
    for (const [key, fld] of Object.entries(f.data.fields)) {
      const input = $("#pf-" + CSS.escape(key));
      if (input && input !== document.activeElement && input.value !== fld.text) input.value = fld.text;
      const c = $(`[data-count="${CSS.escape(key)}"]`);
      if (c) c.textContent = `(${fld.text.length}/${fld.max || 600})`;
    }
    $("#pe-save").disabled = !f.dirty;
    $("#pe-discard").disabled = !f.dirty;
    $("#pe-undo").disabled = !pe.hist.length;
    $("#pe-redo").disabled = !pe.fut.length;
    pushToFrame();
  }

  /* ---------- כללי ---------- */
  function render(name) {
    if (!files[name]) return;
    if (name === "people") renderPeople();
    if (name === "gallery") renderGallery();
    if (name === "site") renderSite();
    if (name.startsWith("pages/")) renderPage(name);
  }
  function clean(v) {
    const out = {};
    for (const [k, val] of Object.entries(v)) out[k] = typeof val === "string" ? val.trim() : val;
    return out;
  }

  route();
})();
