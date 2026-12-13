// מסך הלידים - צד הדפדפן. כל טקסט שמגיע מהטופס נכנס עם textContent בלבד (לא innerHTML).
(() => {
  const $ = (s) => document.querySelector(s);
  const STATUS_HE = { new: "חדש", in_progress: "בטיפול", done: "טופל", not_relevant: "לא רלוונטי" };
  const FORM_HE = { volunteer: "התנדבות" };
  // שמות בעברית לשדות של הטופס (ממלאים כשצוות 3 סוגר את שמות השדות). שדה שאין לו שם כאן יוצג בשם המקורי.
  const FIELD_HE = {};
  const state = { status: "", page: 1, total: 0, size: 50, leads: [], current: null };

  const fmtDate = (iso) =>
    new Date(iso).toLocaleString("he-IL", {
      timeZone: "Asia/Jerusalem", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    }
    for (const k of kids) if (k) n.append(k);
    return n;
  };
  const say = (node, msg, err = false) => { node.textContent = msg; node.classList.toggle("err", err); };
  const digits = (p) => (p || "").replace(/[^\d+]/g, "");
  const waNumber = (p) => { const d = digits(p).replace(/^\+/, ""); return d.startsWith("0") ? "972" + d.slice(1) : d; };

  function query(extra = {}) {
    const f = new FormData($("#filters"));
    const p = new URLSearchParams();
    for (const [k, v] of f.entries()) if (v) p.set(k, v);
    if (state.status) p.set("status", state.status);
    for (const [k, v] of Object.entries(extra)) p.set(k, v);
    return p;
  }

  async function api(path, opts = {}) {
    const res = await fetch(path, { credentials: "same-origin", ...opts });
    if (res.status === 401) { location.reload(); throw new Error("auth"); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || res.statusText);
    return data;
  }

  async function load() {
    say($("#msg"), "טוען...");
    try {
      const data = await api("/api/admin/leads?" + query({ page: state.page }));
      Object.assign(state, { total: data.total, size: data.size, leads: data.leads });
      render(data);
      say($("#msg"), data.total ? `${data.total} פניות` : "");
      $("#export").href = "/api/admin/leads.csv?" + query();
    } catch (e) {
      if (e.message !== "auth") say($("#msg"), "לא הצלחנו לטעון את הפניות. נסו לרענן את העמוד.", true);
    }
  }

  function render(data) {
    // מונים
    const c = data.counts || {};
    $("#c-all").textContent = Object.values(c).reduce((a, b) => a + b, 0);
    for (const s of Object.keys(STATUS_HE)) $("#c-" + s).textContent = c[s] || 0;

    // רשימת טפסים לסינון
    const sel = $("#filters select[name=form]");
    const chosen = sel.value;
    sel.replaceChildren(el("option", { value: "", text: "כל הטפסים" }),
      ...(data.forms || []).map((f) => el("option", { value: f, text: FORM_HE[f] || f })));
    sel.value = chosen;

    // שורות
    const rows = $("#rows");
    rows.replaceChildren();
    for (const l of state.leads) {
      const open = el("button", { type: "button", class: "btn btn-ghost", text: "פרטים" });
      open.setAttribute("aria-label", `פרטי הפנייה של ${l.name || "ללא שם"}`);
      open.addEventListener("click", () => openLead(l.id));
      rows.append(el("tr", { class: l.status === "new" ? "is-new" : "" },
        el("td", { "data-label": "תאריך" }, el("span", { class: "ltr", text: fmtDate(l.created_at) })),
        el("td", { class: "name", text: l.name || "-" }),
        el("td", { "data-label": "טלפון" }, l.phone ? el("a", { href: "tel:" + digits(l.phone), class: "ltr", text: l.phone }) : "-"),
        el("td", { "data-label": "מייל" }, l.email ? el("a", { href: "mailto:" + l.email, class: "ltr", text: l.email }) : "-"),
        el("td", { "data-label": "טופס", text: FORM_HE[l.form] || l.form }),
        el("td", {}, el("span", { class: "badge " + l.status, text: STATUS_HE[l.status] || l.status })),
        el("td", {}, open),
      ));
    }
    $("#empty").hidden = state.leads.length > 0;

    const pages = Math.max(1, Math.ceil(state.total / state.size));
    $("#pageinfo").textContent = `עמוד ${state.page} מתוך ${pages}`;
    $("#prev").disabled = state.page <= 1;
    $("#next").disabled = state.page >= pages;
  }

  function openLead(id) {
    const l = state.leads.find((x) => x.id === id);
    if (!l) return;
    state.current = l;
    $("#d-title").textContent = l.name || "ללא שם";
    $("#d-meta").textContent = `${FORM_HE[l.form] || l.form} · התקבל ב-${fmtDate(l.created_at)}`;

    const contact = $("#d-contact");
    contact.replaceChildren();
    if (l.phone) {
      contact.append(el("a", { class: "btn", href: "tel:" + digits(l.phone), text: "חיוג" }));
      contact.append(el("a", { class: "btn btn-ghost", href: "https://wa.me/" + waNumber(l.phone), target: "_blank", rel: "noopener noreferrer", text: "וואטסאפ" }));
    }
    if (l.email) contact.append(el("a", { class: "btn btn-ghost", href: "mailto:" + l.email, text: "מייל" }));

    const dl = $("#d-fields");
    dl.replaceChildren();
    const rows = [["שם", l.name], ["טלפון", l.phone], ["מייל", l.email],
      ...Object.entries(l.fields || {}).map(([k, v]) => [FIELD_HE[k] || k, Array.isArray(v) ? v.join(", ") : v]),
      ["עמוד", l.page], ["הסכמה", l.consent_text || "אושרה"]];
    for (const [k, v] of rows) {
      if (v === undefined || v === null || v === "") continue;
      dl.append(el("dt", { text: k }), el("dd", { text: String(v) }));
    }

    $("#d-status").value = l.status;
    $("#d-notes").value = l.notes || "";
    $("#d-updated").textContent = l.updated_by ? `עודכן לאחרונה ע"י ${l.updated_by} ב-${fmtDate(l.updated_at)}` : "";
    say($("#d-msg"), "");
    $("#drawer").showModal();
  }

  async function saveLead() {
    const l = state.current;
    if (!l) return;
    say($("#d-msg"), "שומר...");
    try {
      const { lead } = await api("/api/admin/leads/" + l.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: $("#d-status").value, notes: $("#d-notes").value }),
      });
      Object.assign(l, lead);
      say($("#d-msg"), "נשמר.");
      load();
    } catch (e) {
      if (e.message !== "auth") say($("#d-msg"), "השמירה נכשלה. נסו שוב.", true);
    }
  }

  async function deleteLead() {
    const l = state.current;
    if (!l) return;
    if (!confirm(`למחוק לצמיתות את הפנייה של ${l.name || "ללא שם"}? אי אפשר לשחזר אותה.`)) return;
    try {
      await api("/api/admin/leads/" + l.id, { method: "DELETE" });
      $("#drawer").close();
      say($("#msg"), "הפנייה נמחקה.");
      load();
    } catch (e) {
      if (e.message !== "auth") say($("#d-msg"), "המחיקה נכשלה. נסו שוב.", true);
    }
  }

  // אירועים
  document.querySelectorAll(".chip").forEach((b) =>
    b.addEventListener("click", () => {
      state.status = b.dataset.status;
      state.page = 1;
      document.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      load();
    }));
  $("#filters").addEventListener("submit", (e) => { e.preventDefault(); state.page = 1; load(); });
  $("#reset").addEventListener("click", () => { $("#filters").reset(); state.page = 1; load(); });
  $("#prev").addEventListener("click", () => { state.page--; load(); $("#list").focus(); });
  $("#next").addEventListener("click", () => { state.page++; load(); $("#list").focus(); });
  $("#d-save").addEventListener("click", saveLead);
  $("#d-delete").addEventListener("click", deleteLead);
  $("#drawer").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

  api("/api/admin/me").then((d) => { $("#me").textContent = d.email; }).catch(() => {});
  load();
  // רענון אוטומטי כל דקה, כשהמגירה סגורה
  setInterval(() => { if (!$("#drawer").open && document.visibilityState === "visible") load(); }, 60_000);
})();
