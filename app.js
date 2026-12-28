const NS = "http://w3.org";
const ART = {
  oat: [["rect", { x: 18, y: 28, width: 48, height: 30, rx: 12, fill: "var(--soft)" }], ["path", { d: "M66 34h6a7 7 0 0 1 0 14h-6M30 19c0-4 4-4 4-8M46 19c0-4 4-4 4-8M14 64h56" }]],
  sage: [["path", { d: "M22 64C34 44 52 26 76 14" }], ["path", { d: "M40 46c-14-2-18-12-12-22 10 2 16 10 12 22zM56 30c2-12 12-16 20-12-2 10-10 14-20 12z", fill: "var(--soft)" }]],
  lavender: [["path", { d: "M26 54h42a13 13 0 0 0 2-26 18 18 0 0 0-34-4 12 12 0 0 0-10 30z", fill: "var(--soft)" }], ["path", { d: "M20 20v6M17 23h6M76 16v6M73 19h6" }]],
  pastel: [["path", { d: "M48 62S22 46 22 28a14 14 0 0 1 26-7 14 14 0 0 1 26 7c0 18-26 34-26 34z", fill: "var(--soft)" }], ["path", { d: "M16 18v6M13 21h6M80 22v6M77 25h6" }]],
  gothic: [["path", { d: "M54 12a26 26 0 1 0 14 48 21 21 0 1 1-14-48zM68 16l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM20 56l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" }]],
  rave: [["polygon", { points: "52,8 28,42 46,42 42,68 70,32 50,32", fill: "var(--soft)" }], ["path", { d: "M14 28v20M20 20v36M76 20v36M82 28v20" }]]
};
const TIPS = {
  flare: ["Stay supported and loosen your jaw.", "Take a small sip of water nearby.", "Close your eyes for forty quiet seconds."],
  fumes: ["Drink water before warming up your mug.", "Have a quick bite like fruit or cheese.", "Let your shoulders fall on a long exhale."],
  steady: ["Pause near daylight for two calm minutes.", "Try four gentle chair tilts with soft inhales.", "Top up your water glass beside your sofa."],
  ten: ["Practise six wide rib breaths lying down.", "Restock tissues and snacks in your basket.", "Send a brief hello to someone kind."]
};
const MOVES = [
  ["Wide rib breath", "Seated or lying", [["circle", { cx: 30, cy: 22, r: 14, "stroke-dasharray": "3 3" }], ["circle", { cx: 30, cy: 22, r: 6 }]], ["Stack ribs above hips.", "Inhale softly so side ribs widen.", "Exhale gently, then release fully."]],
  ["Chair pelvic tilt", "Sofa friendly", [["path", { d: "M16 32c8-12 20-12 28 0M22 14l8 6 8-6" }]], ["Plant both feet flat.", "Exhale and roll tailbone under.", "Inhale to middle five slow times."]],
  ["Floor heel slide", "Mat or bed", [["path", { d: "M10 34h40M16 34l10-16 8 16M36 28h12" }]], ["Lie on your back, knees bent.", "Exhale sliding one heel forward.", "Inhale back without belly strain."]],
  ["Lift on exhale", "Daily habit", [["path", { d: "M30 34V12M22 20l8-8 8 8" }]], ["Exhale before lifting bags or kids.", "Keep jaw and neck soft."]]
];
const $ = (id) => document.getElementById(id);
const mk = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt !== undefined) e.textContent = txt; return e; };
const svg = (vb, cls, list) => {
  const s = document.createElementNS(NS, "svg");
  s.setAttribute("viewBox", vb); s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor");
  s.setAttribute("stroke-width", "2.2"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
  if (cls) s.setAttribute("class", cls);
  list.forEach(([t, a]) => { const n = document.createElementNS(NS, t); Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v)); s.appendChild(n); });
  return s;
};
const st = { level: "flare", idx: 0, wins: Number(localStorage.getItem("sl_wins") || 0), rows: [], timer: null };
const drawArt = (th) => ["heroArt", "supportArt", "brandArt"].forEach((id) => { const el = $(id); if (el) { el.textContent = ""; el.appendChild(svg("0 0 96 76", "", ART[th] || ART.oat)); } });
const drawTip = () => { $("promptBox").textContent = TIPS[st.level][st.idx % TIPS[st.level].length]; };
const addWin = () => { st.wins += 1; localStorage.setItem("sl_wins", st.wins); $("jarCount").textContent = st.wins + " saved"; };
const setCall = (n, p) => { const a = $("callContactLink"), d = p.replace(/[^\d+]/g, ""); a.classList.toggle("hidden", !d); if (d) { a.href = "tel:" + d; a.textContent = n ? "Ring " + n : "Ring"; } };
const savedTheme = localStorage.getItem("sl_theme") || "oat";
document.documentElement.setAttribute("data-theme", savedTheme); $("themeSelect").value = savedTheme; drawArt(savedTheme);
const savedCalm = localStorage.getItem("sl_calm") === "true";
document.body.classList.toggle("sensory-calm", savedCalm); $("calmToggle").setAttribute("aria-pressed", savedCalm); $("calmToggle").textContent = savedCalm ? "Calm: On" : "Calm: Off";
$("contactName").value = localStorage.getItem("sl_contact_name") || "";
$("contactPhone").value = localStorage.getItem("sl_contact_phone") || "";
setCall($("contactName").value, $("contactPhone").value);
$("jarCount").textContent = st.wins + " saved";
drawTip();
MOVES.forEach(([title, tag, sh, steps]) => {
  const c = mk("article", "card"), h = mk("div", "ex-head"), tw = mk("div"), box = mk("div", "bubble-stack");
  h.appendChild(svg("0 0 60 44", "ex-art", sh)); tw.append(mk("h3", "", title), mk("span", "badge", tag)); h.appendChild(tw);
  steps.forEach((x) => box.appendChild(mk("div", "bubble", x))); c.append(h, box); $("exerciseCards").appendChild(c);
});
$("themeSelect").onchange = () => { const v = $("themeSelect").value; document.documentElement.setAttribute("data-theme", v); localStorage.setItem("sl_theme", v); drawArt(v); };
$("calmToggle").onclick = () => { const on = document.body.classList.toggle("sensory-calm"); $("calmToggle").setAttribute("aria-pressed", on); $("calmToggle").textContent = on ? "Calm: On" : "Calm: Off"; localStorage.setItem("sl_calm", on); };
document.querySelectorAll(".tab-btn").forEach((b) => { b.onclick = () => { document.querySelectorAll(".tab-btn,.panel").forEach((x) => x.classList.remove("active")); b.classList.add("active"); $("tab-" + b.dataset.tab).classList.add("active"); }; });
document.querySelectorAll(".energy-btn").forEach((b) => { b.onclick = () => { document.querySelectorAll(".energy-btn").forEach((x) => x.classList.remove("active")); b.classList.add("active"); st.level = b.dataset.level; st.idx = 0; drawTip(); }; });
$("anotherPromptBtn").onclick = () => { st.idx += 1; drawTip(); };
$("donePromptBtn").onclick = addWin;
document.querySelectorAll(".tile-btn").forEach((b) => { b.onclick = addWin; });
$("breathBtn").onclick = () => {
  if (st.timer) { clearInterval(st.timer); st.timer = null; $("breathOrb").classList.remove("expand"); $("breathBtn").textContent = "Begin"; $("breathCue").textContent = "Stopped"; $("breathTimer").textContent = "60s"; return; }
  let s = 60; $("breathBtn").textContent = "Stop";
  const tick = () => { const inn = (60 - s) % 10 < 4; $("breathOrb").classList.toggle("expand", inn); $("breathCue").textContent = inn ? "Breathe in..." : "Breathe out..."; $("breathTimer").textContent = s + "s"; if (s <= 0) { clearInterval(st.timer); st.timer = null; $("breathOrb").classList.remove("expand"); $("breathBtn").textContent = "Begin"; $("breathCue").textContent = "Complete"; addWin(); } s -= 1; };
  tick(); st.timer = setInterval(tick, 1000);
};
$("copyHelpBtn").onclick = () => { const m = "Having a tough afternoon — could you pop round with milk or sit with the little ones briefly?"; navigator.clipboard?.writeText(m).then(() => { $("copyStatus").textContent = "Copied"; }, () => { $("copyStatus").textContent = m; }); };
$("saveContactBtn").onclick = () => { const n = $("contactName").value.trim(), p = $("contactPhone").value.trim(); localStorage.setItem("sl_contact_name", n); localStorage.setItem("sl_contact_phone", p); setCall(n, p); };
const drawList = () => {
  const area = $("areaFilter").value, kind = $("categoryFilter").value, w = $("listingsWrap"); w.textContent = "";
  const hits = st.rows.filter((r) => (area === "all" || r.area === area) && (kind === "all" || r.category === kind));
  if (!hits.length) { const c = mk("div", "card"); c.appendChild(mk("div", "bubble", "No entries for this filter yet.")); w.appendChild(c); return; }
  hits.forEach((r) => {
    const c = mk("article", "card"), m = mk("div", "listing-meta");
    if (r.area) m.appendChild(mk("span", "badge", r.area));
    if (r.category) m.appendChild(mk("span", "badge", r.category));
    c.append(m, mk("h3", "", r.title));
    if (r.details) c.appendChild(mk("div", "bubble", r.details));
    if (r.perk) c.appendChild(mk("div", "bubble notice-bubble", r.perk));
    if (r.code || r.url) {
      const act = mk("div", "row-actions");
      if (r.code) { const b = mk("button", "secondary-btn", "Code: " + r.code); b.type = "button"; b.onclick = () => navigator.clipboard?.writeText(r.code).then(() => { b.textContent = "Copied: " + r.code; }); act.appendChild(b); }
      if (r.url) { const a = mk("a", "primary-btn link-btn", r.linkLabel || "Open"); a.href = r.url; a.target = "_blank"; a.rel = "noopener noreferrer"; act.appendChild(a); }
      c.appendChild(act);
    }
    w.appendChild(c);
  });
};
$("areaFilter").onchange = drawList; $("categoryFilter").onchange = drawList;
fetch("listings.json?v=9").then((r) => r.json()).then((rows) => { st.rows = Array.isArray(rows) ? rows : []; }).catch(() => { st.rows = []; }).finally(() => {
  const sel = $("areaFilter"); sel.textContent = ""; const o = mk("option", "", "All areas"); o.value = "all"; sel.appendChild(o);
  [...new Set(st.rows.map((r) => r.area).filter(Boolean))].forEach((t) => { const op = mk("option", "", t); op.value = t; sel.appendChild(op); });
  drawList();
});
