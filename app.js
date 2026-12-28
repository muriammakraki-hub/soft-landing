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
    title: "1. 360° connection breath",
    steps: [
      "Sit or lie with ribs resting softly over pelvis.",
      "Inhale through your nose so side ribs widen and pelvic floor relaxes.",
      "Exhale as if fogging a mirror, lightly lifting inward, then fully let go."
    ],
    videoUrl: ""
  },
  {
    title: "2. Seated pelvic tilts",
    steps: [
      "Sit near the front of a chair or sofa, feet flat.",
      "Exhale and tuck your tailbone gently under.",
      "Inhale back to neutral. Repeat 5 slow times."
    ],
    videoUrl: ""
  },
  {
    title: "3. Lying heel slides",
    steps: [
      "Lie on your back with knees bent and ribs relaxed.",
      "Exhale as you slide one heel out along the floor.",
      "Inhale back in. Stop before any tummy doming or ache."
    ],
    videoUrl: ""
  },
  {
    title: "4. Exhale on lift",
    steps: [
      "Start a soft exhale right before lifting a toddler, buggy, or washing.",
      "Keep your jaw loose instead of holding your breath."
    ],
    videoUrl: ""
  }
];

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
  calmToggle.textContent = savedCalm ? "Sensory-calm: On" : "Sensory-calm: Off";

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
    link.href = `tel:${cleanPhone}`;
    link.textContent = name ? `Call ${name}` : "Call";
    link.classList.remove("hidden");
  } else {
    link.classList.add("hidden");
  }
}

function renderExercises() {
  const wrap = document.getElementById("exerciseCards");
  wrap.innerHTML = EXERCISES.map((ex) => {
    const bubbles = ex.steps.map((s) => `<div class="bubble">${s}</div>`).join("");
    const media = ex.videoUrl
      ? `<iframe class="video-frame" src="${ex.videoUrl}" title="${ex.title}" loading="lazy" allowfullscreen></iframe>`
      : `<div class="video-placeholder">Video slot: paste a YouTube embed URL into <code>videoUrl</code> in <code>app.js</code> to show a demo clip here.</div>`;
    return `<article class="card"><h3>${ex.title}</h3><div class="bubble-stack">${bubbles}</div>${media}</article>`;
  }).join("");
}

function renderPrompt() {
  const list = PROMPTS[state.level];
  promptBox.textContent = list[state.promptIndex % list.length];
}

function renderJar() {
  jarCount.textContent = `${state.wins} ${state.wins === 1 ? "tiny win" : "tiny wins"}`;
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
  calmToggle.textContent = next ? "Sensory-calm: On" : "Sensory-calm: Off";
  localStorage.setItem("sl_calm", String(next));
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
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
document.querySelectorAll(".basic-btn").forEach((btn) => btn.addEventListener("click", addWin));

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
    timer.textContent = `${left}s`;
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

document.getElementById("copyHelpBtn").addEventListener("click", async () => {
  const text = "Having a rough flare/day — no need to chat, could you drop milk or sit with the kids for 30 mins?";
  const status = document.getElementById("copyStatus");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "Copied. Paste into WhatsApp or SMS.";
  } catch {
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
  const areas = [...new Set(state.listings.map((item) => item.area))];
  const options = ['<option value="all">All UK areas</option>'];
  areas.forEach((area) => {
    const selected = area === "Southampton" ? " selected" : "";
    options.push(`<option value="${area}"${selected}>${area}</option>`);
  });
  select.innerHTML = options.join("");
}

function handleCodeCopy(event) {
  const btn = event.currentTarget;
  const code = btn.dataset.code;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(
      () => {
        btn.textContent = "Copied: " + code;
      },
      () => {
        btn.textContent = "Code: " + code;
      }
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
    wrap.innerHTML = '<div class="card"><div class="bubble">No listings match that filter yet.</div></div>';
    return;
  }

  wrap.innerHTML = filtered
    .map(
      (item) =>
        '<article class="card">' +
        '<div class="listing-meta">' +
        '<span class="badge">' + item.area + "</span>" +
        '<span class="badge">' + item.category + "</span>" +
        (item.featured ? '<span class="badge">Partner slot</span>' : '<span class="badge">Free listing</span>') +
        "</div>" +
        "<h3>" + item.title + "</h3>" +
        '<div class="bubble">' + item.details + "</div>" +
        (item.perk ? '<div class="bubble notice-bubble">' + item.perk + "</div>" : "") +
        '<div class="row-actions">' +
(item.code ? 'Copy code: ' + item.code + "" : "") +
(item.url ? '' + (item.linkLabel || "Visit") + "" : "") +
"" +
""
)
.join("");
wrap.querySelectorAll(".copy-code-btn").forEach((btn) => {
btn.addEventListener("click", handleCodeCopy);
});
}
document.getElementById("areaFilter").addEventListener("change", renderListings);
document.getElementById("categoryFilter").addEventListener("change", renderListings);
function loadListings() {
fetch("listings.json?v=4")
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
navigator.serviceWorker.register("sw.js?v=4").catch(() => {});
}
