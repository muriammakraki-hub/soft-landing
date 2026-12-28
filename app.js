const PROMPTS = {
  flare: [
    "Stay lying down or seated. Unclench your jaw and drop your tongue from the roof of your mouth.",
    "Sip water within arm's reach. Nothing non-urgent needs doing this hour.",
    "Dim one light or close your eyes for 45 seconds while the kids are in a safe spot."
  ],
  fumes: [
    "Drink half a glass of water before reheating your tea or coffee.",
    "Eat one zero-prep snack (banana, oatcake, or cheese) right now.",
    "Drop your shoulders away from your ears and take three long exhales."
  ],
  steady: [
    "Step by an open window or doorway for two minutes of daylight.",
    "Try 4 gentle seated pelvic tilts with a full release on every inhale.",
    "Fill a water bottle and leave it where you sit most often."
  ],
  ten: [
    "Lie on your back for 6 slow 360-degree connection breaths and 6 heel slides.",
    "Pack a small sofa basket with snacks, tissues, and earplugs for tomorrow.",
    "Message one trusted person a short hello before the evening rush."
  ]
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
  const savedTheme = localStorage.getItem("sl_theme") || "sage";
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
    link.textContent = name ? `Call ${name}` : "Call contact";
    link.classList.remove("hidden");
  } else {
    link.classList.add("hidden");
  }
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

document.querySelectorAll(".basic-btn").forEach((btn) => {
  btn.addEventListener("click", addWin);
});

document.getElementById("breathBtn").addEventListener("click", () => {
  const btn = document.getElementById("breathBtn");
  const cue = document.getElementById("breathCue");
  const timer = document.getElementById("breathTimer");

  if (state.breathInterval) {
    clearInterval(state.breathInterval);
    state.breathInterval = null;
    btn.textContent = "Start 60s breath";
    cue.textContent = "Paused whenever you need.";
    timer.textContent = "60s";
    return;
  }

  let left = 60;
  btn.textContent = "Stop";
  const tick = () => {
    const phase = (60 - left) % 10;
    cue.textContent = phase < 4 ? "Breathe in softly through your nose..." : "Breathe out slowly and soften your jaw...";
    timer.textContent = `${left}s`;
    if (left <= 0) {
      clearInterval(state.breathInterval);
      state.breathInterval = null;
      btn.textContent = "Start 60s breath";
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
    wrap.innerHTML = '<div class="card"><p class="muted">No listings match that filter yet.</p></div>';
    return;
  }

  wrap.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div class="listing-meta">
          <span class="badge">${item.area}</span>
          <span class="badge">${item.category}</span>
          ${item.featured ? '<span class="badge">Partner slot</span>' : '<span class="badge">Free listing</span>'}
        </div>
        <h3>${item.title}</h3>
        <p>${item.details}</p>
        ${item.perk ? `<p class="notice">${item.perk}</p>` : ""}
      </article>`
    )
    .join("");
}

document.getElementById("areaFilter").addEventListener("change", renderListings);
document.getElementById("categoryFilter").addEventListener("change", renderListings);

async function loadListings() {
  try {
    const res = await fetch("listings.json");
    state.listings = await res.json();
  } catch {
    state.listings = [];
  }
  populateAreas();
  renderListings();
}

applySavedPreferences();
renderPrompt();
renderJar();
loadListings();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
[
  {
    "title": "Placeholder: First-birthday cake smash baker (Southampton)",
    "area": "Southampton",
    "category": "Milestones",
    "featured": true,
    "details": "Swap with a Shirley, Portswood, or Bitterne baker offering allergy-aware smash cakes.",
    "perk": "10% off smash cakes for app members",
    "code": "OAT10",
    "url": "https://instagram.com",
    "linkLabel": "View Instagram"
  },
  {
    "title": "Placeholder: Relaxed newborn & toddler photographer (Southampton)",
    "area": "Southampton",
    "category": "Milestones",
    "featured": true,
    "details": "Swap with a photographer welcoming sensory breaks, feeding pauses, and shy toddlers.",
    "perk": "1 bonus digital print with any mini session",
    "code": "SOFTPRINT",
    "url": "https://instagram.com",
    "linkLabel": "Check availability"
  },
  {
    "title": "Placeholder: Buggy-friendly postnatal Pilates & pelvic rehab (Southampton)",
    "area": "Southampton",
    "category": "Pilates & Rehab",
    "featured": true,
    "details": "Swap with a local teacher offering baby-on-mat sessions, seated options, and trauma-aware cueing.",
    "perk": "Discounted first taster class",
    "code": "COREFIRST",
    "url": "https://instagram.com",
    "linkLabel": "Book taster"
  },
  {
    "title": "Placeholder: Family café with enclosed toddler corner (Southampton)",
    "area": "Southampton",
    "category": "Kid-Occupied Spaces",
    "featured": true,
    "details": "Swap with a local café with step-free buggy space, changing table, and quieter morning hours.",
    "perk": "Free babyccino with any hot drink",
    "code": "MUMBREW",
    "url": "https://instagram.com",
    "linkLabel": "See opening times"
  },
  {
    "title": "Southampton SEND, chronic pain & mum peer meetups",
    "area": "Southampton",
    "category": "Support Groups",
    "featured": false,
    "details": "Add verified community centre, library rhyme-time, and parent-carer sessions across SO14–SO19.",
    "perk": "",
    "code": "",
    "url": "",
    "linkLabel": ""
  },
  {
    "title": "Placeholder: UK alt, goth & rave baby-clothes brand",
    "area": "UK-wide / Online",
    "category": "Offers",
    "featured": true,
    "details": "Swap with an independent UK maker selling tag-free, sensory-friendly graphic rompers and tees.",
    "perk": "15% off first order across the UK",
    "code": "RAVEBABY15",
    "url": "https://instagram.com",
    "linkLabel": "Shop brand"
  }
]
