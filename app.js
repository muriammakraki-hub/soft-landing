const PROMPTS = {
  flare: [
    "Stay lying down or seated. Unclench your jaw.",
    "Take one sip of water within arm's reach.",
    "Dim one lamp and rest your eyes for 45 seconds."
  ],
  fumes: [
    "Drink half a glass of water before reheating your tea.",
    "Grab one zero-prep snack (oatcake, cheese, banana).",
    "Drop your shoulders and do three long exhales."
  ],
  steady: [
    "Stand by an open window for two minutes of daylight.",
    "Try 4 seated pelvic tilts, softening on each inhale.",
    "Refill a water bottle where you sit most often."
  ],
  ten: [
    "Do 6 slow 360-degree breaths and 6 lying heel slides.",
    "Top up a sofa basket with snacks, tissues, and earplugs.",
    "Send one quick hello to a friend before tea time."
  ]
};

const EXERCISES = [
  {
    title: "360° connection breath",
    tag: "Seated or lying",
    art: '<svg class="ex-art" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="30" cy="22" r="14" stroke-dasharray="3 3"></circle><circle cx="30" cy="22" r="6"></circle><path d="M10 22h5M45 22h5"></path></svg>',
    steps: [
      "Rest ribs softly over pelvis.",
      "Inhale through your nose so side ribs widen and pelvic floor softens.",
      "Exhale as if fogging a mirror, lightly lifting inward, then fully let go."
    ],
    videoUrl: ""
  },
  {
    title: "Seated pelvic tilts",
    tag: "Chair or sofa",
    art: '<svg class="ex-art" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 32c8-12 20-12 28 0"></path><path d="M22 14l8 6 8-6"></path></svg>',
    steps: [
      "Sit near the front edge with feet flat.",
      "Exhale and tuck your tailbone gently under.",
      "Inhale back to neutral. Repeat 5 slow times."
    ],
    videoUrl: ""
  },
  {
    title: "Lying heel slides",
    tag: "Floor or bed",
    art: '<svg class="ex-art" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 34h40"></path><path d="M16 34l10-16 8 16"></path><path d="M36 28h12M44 24l4 4-4 4"></path></svg>',
    steps: [
      "Lie on your back, knees bent, ribs calm.",
      "Exhale and slide one heel along the floor.",
      "Inhale back in. Stop before any tummy doming."
    ],
    videoUrl: ""
  },
  {
    title: "Exhale on lift",
    tag: "Everyday habit",
    art: '<svg class="ex-art" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M30 34V12M22 20l8-8 8 8"></path></svg>',
    steps: [
      "Start a soft exhale right before lifting a toddler or buggy.",
      "Keep your jaw loose instead of holding your breath."
    ],
    videoUrl: ""
  }
];

const CATEGORY_ICONS = {
  "Milestones": '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6z"></path><path d="M4 13a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4"></path><path d="M12 5v4"></path></svg>',
  "Offers": '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12l-8 8-9-9V4h7l10 8z"></path><circle cx="7.5" cy="8.5" r="1.2"></circle></svg>',
  "Pilates & Rehab": '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg>',
  "Kid-Occupied Spaces": '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"></path><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"></path></svg>',
  "Support Groups": '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"></path></svg>'
};

const state = {
  level: "flare",
  promptIndex: 0,
  wins: Number(localStorage.getItem("sl_wins") || 0),
  listings: [],
  breathInterval: null
};

const themeSelect = document.getElementById("themeSelect");
const calmToggle = document.getElementById("calmToggle");
const promptBox = document.getElementById("promptBox");
const jarCount = document.getElementById("jarCount");

function applySavedPreferences() {
  const savedTheme = localStorage.getItem("sl_theme") || "oat";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeSelect.value = savedTheme;

  const savedCalm = localStorage.getItem("sl_calm") === "true";
  document.body.classList.toggle("sensory-calm", savedCalm);
  calmToggle.setAttribute("aria-pressed", String(savedCalm));
  calmToggle.textContent = savedCalm ? "Calm: On" : "Calm: Off";

  const savedName = localStorage.getItem("sl_contact_name") || "";
  const savedPhone = localStorage.getItem("sl_contact_phone") || "";
  document.getElementById("contactName").value = savedName;
  document.getElementById("contactPhone").value = savedPhone;
  updateCallLink(savedName, savedPhone);
}

function updateCallLink(name, phone) {
  const link = document.getElementById("callContactLink");
  const cleanPhone = phone.replace(/[^\d+]/g, "");
  if (cleanPhone) {
    link.href = "tel:" + cleanPhone;
    link.textContent = name ? "Call " + name : "Call";
    link.classList.remove("hidden");
  } else {
    link.classList.add("hidden");
  }
}

function renderExercises() {
  const wrap = document.getElementById("exerciseCards");
  wrap.innerHTML = EXERCISES.map((ex) => {
    const bubbles = ex.steps.map((s) => '<div class="bubble">' + s + "</div>").join("");
    const media = ex.videoUrl
      ? '<iframe class="video-frame" src="' + ex.videoUrl + '" title="' + ex.title + '" loading="lazy" allowfullscreen></iframe>'
      : "";
    return (
      '<article class="card">' +
      '<div class="ex-head">' +
      ex.art +
      '<div><h3>' + ex.title + '</h3><span class="badge">' + ex.tag + "</span></div>" +
      "</div>" +
      '<div class="bubble-stack">' + bubbles + "</div>" +
      media +
      "</article>"
    );
  }).join("");
}

function renderPrompt() {
  const list = PROMPTS[state.level];
  promptBox.textContent = list[state.promptIndex % list.length];
}

function renderJar() {
  jarCount.textContent = state.wins + (state.wins === 1 ? " tiny win" : " tiny wins");
}

function addWin() {
  state.wins += 1;
  localStorage.setItem("sl_wins", String(state.wins));
  renderJar();
}

themeSelect.addEventListener("change", () => {
  document.documentElement.setAttribute("data-theme", themeSelect.value);
  localStorage.setItem("sl_theme", themeSelect.value);
});

calmToggle.addEventListener("click", () => {
  const next = !document.body.classList.contains("sensory-calm");
  document.body.classList.toggle("sensory-calm", next);
  calmToggle.setAttribute("aria-pressed", String(next));
  calmToggle.textContent = next ? "Calm: On" : "Calm: Off";
  localStorage.setItem("sl_calm", String(next));
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

document.querySelectorAll(".energy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".energy-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.level = btn.dataset.level;
    state.promptIndex = 0;
    renderPrompt();
  });
});

document.getElementById("anotherPromptBtn").addEventListener("click", () => {
  state.promptIndex += 1;
  renderPrompt();
});

document.getElementById("donePromptBtn").addEventListener("click", addWin);
document.querySelectorAll(".tile-btn").forEach((btn) => btn.addEventListener("click", addWin));

document.getElementById("breathBtn").addEventListener("click", () => {
  const btn = document.getElementById("breathBtn");
  const cue = document.getElementById("breathCue");
  const timer = document.getElementById("breathTimer");
  const orb = document.getElementById("breathOrb");

  if (state.breathInterval) {
    clearInterval(state.breathInterval);
    state.breathInterval = null;
    orb.classList.remove("expand");
    btn.textContent = "Start 60s";
    cue.textContent = "Paused whenever you need";
    timer.textContent = "60s";
    return;
  }

  let left = 60;
  btn.textContent = "Stop";
  const tick = () => {
    const phase = (60 - left) % 10;
    const inhaling = phase < 4;
    orb.classList.toggle("expand", inhaling);
    cue.textContent = inhaling ? "Breathe in softly..." : "Breathe out and soften...";
    timer.textContent = left + "s";
    if (left <= 0) {
      clearInterval(state.breathInterval);
      state.breathInterval = null;
      orb.classList.remove("expand");
      btn.textContent = "Start 60s";
      cue.textContent = "Done. One gentle minute counted.";
      addWin();
    }
    left -= 1;
  };
  tick();
  state.breathInterval = setInterval(tick, 1000);
});

document.getElementById("copyHelpBtn").addEventListener("click", () => {
  const text = "Having a rough flare/day — no need to chat, could you drop milk or sit with the kids for 30 mins?";
  const status = document.getElementById("copyStatus");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => { status.textContent = "Copied."; },
      () => { status.textContent = text; }
    );
  } else {
    status.textContent = text;
  }
});

document.getElementById("saveContactBtn").addEventListener("click", () => {
const name = document.getElementById("contactName").value.trim();
const phone = document.getElementById("contactPhone").value.trim();
localStorage.setItem("sl_contact_name", name);
localStorage.setItem("sl_contact_phone", phone);
updateCallLink(name, phone);
});
function populateAreas() {
const select = document.getElementById("areaFilter");
const areas = Array.from(new Set(state.listings.map((item) => item.area)));
const options = ['All UK areas'];
areas.forEach((area) => {
const selected = area === "Southampton" ? " selected" : "";
options.push('<option value="' + area + '"' + selected + ">" + area + "");
});
select.innerHTML = options.join("");
}
function handleCodeCopy(event) {
const btn = event.currentTarget;
const code = btn.dataset.code;
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(code).then(
() => { btn.textContent = "Copied: " + code; },
() => { btn.textContent = "Code: " + code; }
);
} else {
btn.textContent = "Code: " + code;
}
}
function renderListings() {
const area = document.getElementById("areaFilter").value;
const category = document.getElementById("categoryFilter").value;
const wrap = document.getElementById("listingsWrap");
const filtered = state.listings.filter((item) => {
const areaMatch = area === "all" || item.area === area || item.area === "UK-wide / Online";
const catMatch = category === "all" || item.category === category;
return areaMatch && catMatch;
});
  if (!filtered.length) {
wrap.innerHTML = 'No listings match that filter yet.';
return;
}
wrap.innerHTML = filtered
.map((item) => {
const icon = CATEGORY_ICONS[item.category] || CATEGORY_ICONS["Support Groups"];
const codeBtn = item.code
? 'Code: ' + item.code + ""
: "";
const visitBtn = item.url
? '' + (item.linkLabel || "Visit") + ""
: "";
return (
'' +
'' +
'' + icon + "" +
'' + item.title + '' +
'' + item.area + "" +
'' + item.category + "" +
"" +
'' + item.details + "" +
(item.perk ? '' + item.perk + "" : "") +
'' + codeBtn + visitBtn + "" +
""
);
})
.join("");
wrap.querySelectorAll(".copy-code-btn").forEach((btn) => {
btn.addEventListener("click", handleCodeCopy);
});
}
document.getElementById("areaFilter").addEventListener("change", renderListings);
document.getElementById("categoryFilter").addEventListener("change", renderListings);
function loadListings() {
fetch("listings.json?v=5")
.then((res) => res.json())
.then((data) => {
state.listings = Array.isArray(data) ? data : [];
populateAreas();
renderListings();
})
.catch(() => {
state.listings = [];
populateAreas();
renderListings();
});
}
applySavedPreferences();
renderExercises();
renderPrompt();
renderJar();
loadListings();
if ("serviceWorker" in navigator) {
navigator.serviceWorker.register("sw.js?v=5").catch(() => {});
}
