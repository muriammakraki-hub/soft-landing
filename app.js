const PHOTOS = {
  oat: { heroArt: "pexels-tara-winstead-6690220.jpg", supportArt: "pexels-rahimegul-30216013.jpg" },
  sage: { heroArt: "sage.jpg", supportArt: "sage.jpg" },
  lavender: { heroArt: "lavender.jpg", supportArt: "lavender.jpg" },
  pastel: { heroArt: "pastel.jpg", supportArt: "pastel.jpg" },
  gothic: { heroArt: "gothic.jpg", supportArt: "gothic.jpg" },
  rave: { heroArt: "rave.jpg", supportArt: "rave.jpg" }
};
const TIPS = {
  flare: ["Stay supported and loosen your jaw.", "Take a small sip of water nearby.", "Close your eyes for forty quiet seconds."],
  fumes: ["Drink water before warming up your mug.", "Have a quick bite like fruit or cheese.", "Let your shoulders fall on a long exhale."],
  steady: ["Pause near daylight for two calm minutes.", "Try four gentle chair tilts with soft inhales.", "Top up your water glass beside your sofa."],
  ten: ["Practise six wide rib breaths lying down.", "Restock tissues and snacks in your basket.", "Send a brief hello to someone kind."]
};
const MOVES = [
  ["Wide rib breath", "Seated or lying", ["Stack ribs above hips.", "Inhale softly so side ribs widen.", "Exhale gently, then release fully."]],
  ["Chair pelvic tilt", "Sofa friendly", ["Plant both feet flat.", "Exhale and roll tailbone under.", "Inhale to middle five slow times."]],
  ["Floor heel slide", "Mat or bed", ["Lie on your back, knees bent.", "Exhale sliding one heel forward.", "Inhale back without belly strain."]],
  ["Lift on exhale", "Daily habit", ["Exhale before lifting bags or kids.", "Keep jaw and neck soft."]]
];
const $ = (id) => document.getElementById(id);
const mk = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt !== undefined) e.textContent = txt; return e; };
const st = { level: "flare", idx: 0, wins: Number(localStorage.getItem("sl_wins") || 0), rows: [], timer: null };
const drawArt = (th) => {
  const set = PHOTOS[th] || {};
  ["heroArt", "supportArt", "brandArt"].forEach((id) => {
    const el = $(id); if (!el) return;
    el.textContent = "";
    if (set[id]) { const img = mk("img"); img.src = set[id]; img.alt = ""; img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:14px;display:block"; img.onerror = () => { el.textContent = ""; }; el.appendChild(img); }
  });
};
const drawTip = () => { $("promptBox").textContent = TIPS[st.level][st.idx % TIPS[st.level].length]; };
const addWin = () => { st.wins += 1; localStorage.setItem("sl_wins", st.wins); $("jarCount").textContent = st.wins + " saved"; };
const setCall = (n, p) => { const a = $("callContactLink"), d = p.replace(/[^\d+]/g, ""); a.classList.toggle("hidden", !d); if (d) { a.href = "tel:" + d; a.textContent = n ? "Ring " + n : "Ring"; } };
const th0 = localStorage.getItem("sl_theme") || "oat";
document.documentElement.setAttribute("data-theme", th0); $("themeSelect").value = th0; drawArt(th0);
const calm0 = localStorage.getItem("sl_calm") === "true";
document.body.classList.toggle("sensory-calm", calm0); $("calmToggle").setAttribute("aria-pressed", calm0); $("calmToggle").textContent = calm0 ? "Calm: On" : "Calm: Off";
$("contactName").value = localStorage.getItem("sl_contact_name") || ""; $("contactPhone").value = localStorage.getItem("sl_contact_phone") || "";
setCall($("contactName").value, $("contactPhone").value); $("jarCount").textContent = st.wins + " saved"; drawTip();
MOVES.forEach(([t, tag, steps]) => {
  const c = mk("article", "card"), h = mk("div", "ex-head"), box = mk("div", "bubble-stack");
  h.append(mk("h3", "", t), mk("span", "badge", tag));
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
const loadAreas = () => {
  const sel = $("areaFilter"); sel.textContent = "";
  const o = mk("option", "", "All areas"); o.value = "all"; sel.appendChild(o);
  const seen = new Set();
  st.rows.forEach((r) => { if (r.area && !seen.has(r.area)) { seen.add(r.area); const op = mk("option", "", r.area); op.value = r.area; sel.appendChild(op); } });
  drawList();
};
$("areaFilter").onchange = drawList;
$("categoryFilter").onchange = drawList;
fetch("listings.json?v=15").then((r) => r.json()).then((d) => { st.rows = Array.isArray(d) ? d : []; loadAreas(); }).catch(() => { st.rows = []; loadAreas(); });
