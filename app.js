(function () {
  "use strict";

  const STORAGE_LANG = "coursenest_lang";
  const STORAGE_SHORTLIST = "coursenest_shortlist";
  const STORAGE_ORIGIN = "coursenest_origin";

  const DEFAULT_ORIGIN = {
    lat: 13.0827,
    lng: 80.2707,
    labelEn: "Chennai Central",
    labelTa: "சென்னை சென்ட்ரல்",
    isCustom: false
  };

  let state = {
    lang: localStorage.getItem(STORAGE_LANG) === "ta" ? "ta" : "en",
    shortlist: loadShortlist(),
    origin: loadOrigin(),
    deptView: "both",
    deptDistrict: "all",
    courseRadius: "all",
    nearbyRadius: 100,
    nearbyAllTn: false,
    nearbyLevel: "all",
    nearbyDept: "all"
  };

  function loadShortlist() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_SHORTLIST) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveShortlist() {
    localStorage.setItem(STORAGE_SHORTLIST, JSON.stringify(state.shortlist));
    updateShortlistUI();
  }

  function loadOrigin() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_ORIGIN) || "null");
      if (raw && typeof raw.lat === "number" && typeof raw.lng === "number") {
        return raw;
      }
    } catch (_) { /* fallback */ }
    return { ...DEFAULT_ORIGIN };
  }

  function saveOrigin(origin) {
    state.origin = origin;
    localStorage.setItem(STORAGE_ORIGIN, JSON.stringify(origin));
  }

  function t(key) {
    const dict = (window.PORTAL_TRANSLATIONS && window.PORTAL_TRANSLATIONS[state.lang]) || {};
    const fallback = (window.PORTAL_TRANSLATIONS && window.PORTAL_TRANSLATIONS.en) || {};
    return dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const DEPT_VISUALS = {
    gear: { icon: "⚙️", color: "#38BDF8" },
    code: { icon: "💻", color: "#34D399" },
    chart: { icon: "📊", color: "#FBBF24" },
    leaf: { icon: "🌿", color: "#4ADE80" },
    paw: { icon: "🐾", color: "#2DD4BF" },
    heart: { icon: "🩺", color: "#FB7185" },
    scale: { icon: "⚖️", color: "#FCD34D" },
    utensils: { icon: "🍽️", color: "#FB923C" },
    palette: { icon: "🎨", color: "#2DD4BF" },
    compass: { icon: "🏛️", color: "#FDBA74" },
    book: { icon: "📚", color: "#C084FC" },
    grad: { icon: "🎓", color: "#FCD34D" },
    atom: { icon: "🔬", color: "#5EEAD4" },
    film: { icon: "🎬", color: "#F472B6" },
    anchor: { icon: "⚓", color: "#38BDF8" },
    fashion: { icon: "👗", color: "#F472B6" },
    dna: { icon: "🧬", color: "#34D399" },
    flame: { icon: "🏅", color: "#FB923C" }
  };

  function getDeptVisual(d) {
    return DEPT_VISUALS[d && d.iconKey] || { icon: "🎓", color: "#38BDF8" };
  }

  const LEARNING_STYLE_DEPTS = {
    "build-lab": ["engineering", "cs", "science", "biotech", "agriculture"],
    "clinic-people": ["medical", "veterinary-fisheries", "education", "sports-yoga", "agriculture"],
    "studio-creative": ["fashion-textile", "fine-arts", "architecture", "media", "hotel-management"],
    "analysis-policy": ["commerce", "law", "arts", "marine-aviation", "education"]
  };

  function getCourseColleges(course, lang) {
    if (!course) return [];
    const branch = course[lang || state.lang] || course.en || {};
    return branch.colleges || [];
  }

  const QUAL_MATCH_MAP = {
    "12th-sci-maths": ["12th-sci-maths", "science-maths"],
    "12th-sci-bio": ["12th-sci-bio", "science-bio"],
    "12th-comm-arts": ["12th-comm-arts", "commerce-arts"],
    "12th-any": ["12th-any", "any-12th"],
    "ug-done": ["ug-done", "ug-completed"]
  };

  const INT_MATCH_MAP = {
    "coding": ["coding", "coding-tech"],
    "medicine": ["medicine", "medicine-life"],
    "business": ["business", "business-finance"],
    "agriculture": ["agriculture", "agriculture-nature"],
    "design": ["design", "design-arts-hospitality"],
    "law-teaching": ["law-teaching"]
  };

  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getZoneInfo(km) {
    if (km <= 25) return { cls: "dist-city", text: t("zoneCity") };
    if (km <= 150) return { cls: "dist-nearby", text: t("zoneNearby") };
    return { cls: "dist-state", text: t("zoneState") };
  }

  function formatMapsUrl(col) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(col.name + ", " + col.address)}`;
  }

  function getDepartments() {
    return window.COURSENEST_DEPARTMENTS || [];
  }

  function getCourses() {
    return window.COURSENEST_COURSES || [];
  }

  function getDistricts() {
    return window.COURSENEST_DISTRICTS_38 || [];
  }

  function getCollegesList() {
    const map = window.COURSENEST_COLLEGES || {};
    return Object.keys(map).map((k) => ({ id: k, ...map[k] }));
  }

  function getDeptById(id) {
    return getDepartments().find((d) => d.id === id) || null;
  }

  function getCourseById(id) {
    return getCourses().find((c) => c.id === id) || null;
  }

  function getDeptCourseCounts(deptId) {
    const courses = getCourses().filter((c) => c.department === deptId);
    return {
      ug: courses.filter((c) => c.level === "UG").length,
      pg: courses.filter((c) => c.level === "PG").length
    };
  }

  function originLabel() {
    return state.lang === "ta"
      ? (state.origin.labelTa || state.origin.labelEn)
      : (state.origin.labelEn || state.origin.labelTa);
  }

  // =========================================================================
  // 18 Bespoke Animated Cosmic Department SVG Artworks
  // =========================================================================
  function getDeptBannerArtwork(deptId) {
    const art = {
      "engineering": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#07122B"/><path d="M20 40H340 M20 110H340 M20 180H340 M90 20V200 M270 20V200" stroke="#38BDF8" stroke-opacity="0.12"/><g class="anim-spin"><circle cx="132" cy="112" r="52" stroke="#38BDF8" stroke-width="10" stroke-dasharray="14 10"/><circle cx="132" cy="112" r="22" fill="#0C254A" stroke="#FDE68A" stroke-width="4"/></g><g class="anim-spin-rev"><circle cx="242" cy="84" r="32" stroke="#F59E0B" stroke-width="8" stroke-dasharray="10 7"/><circle cx="242" cy="84" r="10" fill="#38BDF8"/></g><rect x="206" y="138" width="66" height="34" rx="8" fill="#0C254A" stroke="#38BDF8" stroke-width="2"/><path d="M220 155H258" stroke="#FDE68A" stroke-width="3" stroke-linecap="round" class="anim-pulse"/></svg>`,
      "cs": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#0C0A24"/><rect x="40" y="42" width="164" height="118" rx="12" fill="#17103B" stroke="#8B5CF6" stroke-width="2"/><path d="M60 78H140 M60 98H180 M60 118H126" stroke="#34D399" stroke-width="4" stroke-linecap="round"/><circle cx="268" cy="70" r="18" fill="#8B5CF6" fill-opacity="0.28" stroke="#A78BFA" stroke-width="2.5" class="anim-pulse"/><circle cx="268" cy="148" r="18" fill="#10B981" fill-opacity="0.25" stroke="#34D399" stroke-width="2.5" class="anim-pulse"/><circle cx="314" cy="110" r="16" fill="#38BDF8" class="anim-orbit"/><path d="M204 86L250 70 M204 118L250 148 M284 78L298 98 M284 142L298 122" stroke="#34D399" stroke-width="2.5"/><rect x="78" y="172" width="90" height="8" rx="4" fill="#A78BFA"/></svg>`,
      "commerce": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#061A1B"/><rect x="52" y="136" width="30" height="48" rx="6" fill="#10B981" fill-opacity="0.5"/><rect x="96" y="108" width="30" height="76" rx="6" fill="#10B981" fill-opacity="0.75"/><rect x="140" y="76" width="30" height="108" rx="6" fill="#34D399"/><rect x="184" y="52" width="30" height="132" rx="6" fill="#F59E0B"/><path d="M54 122L112 92L160 64L212 40" stroke="#FDE68A" stroke-width="3.5" stroke-linecap="round"/><circle cx="280" cy="112" r="46" stroke="#F59E0B" stroke-dasharray="5 5" stroke-width="2" class="anim-spin"/><circle cx="280" cy="112" r="34" fill="#08332C" stroke="#FDE68A" stroke-width="3"/><text x="268" y="125" fill="#FDE68A" font-size="34" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">₹</text></svg>`,
      "agriculture": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#071D12"/><path d="M32 164Q180 126 328 164V194H32Z" fill="#22C55E" fill-opacity="0.22"/><g class="anim-tilt"><path d="M180 166V74" stroke="#4ADE80" stroke-width="5" stroke-linecap="round"/><path d="M180 124C144 122 126 94 146 72C168 78 178 100 180 124Z" fill="#22C55E"/><path d="M180 106C216 104 234 76 214 54C192 60 182 82 180 106Z" fill="#86EFAC"/></g><circle cx="286" cy="58" r="24" fill="#F59E0B" fill-opacity="0.3" stroke="#FDE68A" stroke-width="2.5" class="anim-orbit"/><circle cx="94" cy="76" r="6" fill="#4ADE80" class="anim-float"/><circle cx="118" cy="52" r="4" fill="#FDE68A" class="anim-float"/></svg>`,
      "veterinary-fisheries": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#061926"/><g class="anim-wave"><path d="M36 156Q95 138 150 156T264 156T328 156" stroke="#2DD4BF" stroke-width="3.5" stroke-linecap="round"/><path d="M36 176Q95 158 150 176T264 176T328 176" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/></g><g class="anim-float"><path d="M182 96C218 70 268 76 290 102C268 128 218 134 182 108L154 124V80L182 96Z" fill="#2DD4BF"/><circle cx="260" cy="96" r="4" fill="#061926"/></g><circle cx="96" cy="86" r="34" fill="#0B3646" stroke="#FDE68A" stroke-width="3" class="anim-pulse"/><path d="M96 70V102 M80 86H112" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/></svg>`,
      "medical": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#19091A"/><circle cx="106" cy="110" r="50" fill="#3D0D22" stroke="#FB7185" stroke-opacity="0.65" stroke-width="3" class="anim-orbit"/><path d="M106 82V138 M78 110H134" stroke="#FB7185" stroke-width="10" stroke-linecap="round"/><path d="M168 116H204L220 72L238 156L256 92L270 116H328" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-ecg"/><circle cx="246" cy="52" r="14" stroke="#FDE68A" stroke-width="2.5" stroke-dasharray="4 3" class="anim-spin"/></svg>`,
      "law": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#1B0917"/><path d="M180 42V172 M130 172H230" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><g class="anim-tilt"><path d="M96 72H264" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/><path d="M96 72L72 126H120L96 72Z" stroke="#FDE68A" stroke-width="2.5" fill="#F59E0B" fill-opacity="0.3"/><path d="M264 72L240 126H288L264 72Z" stroke="#FDE68A" stroke-width="2.5" fill="#F59E0B" fill-opacity="0.3"/></g><rect x="136" y="180" width="88" height="14" rx="4" fill="#BE123C"/></svg>`,
      "hotel-management": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#1E0B15"/><rect x="74" y="54" width="128" height="128" rx="10" fill="#421C0D" stroke="#FB923C" stroke-width="2.5"/><path d="M98 84H118 M138 84H158 M98 110H118 M138 110H158 M98 136H118 M138 136H158" stroke="#FDE68A" stroke-width="4" stroke-linecap="round"/><rect x="122" y="152" width="32" height="30" rx="4" fill="#F59E0B"/><g class="anim-float"><path d="M234 146C234 114 300 114 300 146H234Z" fill="#FB923C"/><circle cx="267" cy="112" r="7" fill="#FDE68A"/></g><path d="M254 96Q264 82 254 70 M276 96Q286 82 276 70" stroke="#F0ABFC" stroke-width="2.5" stroke-linecap="round" class="anim-pulse"/><path d="M222 154H310" stroke="#FDE68A" stroke-width="4" stroke-linecap="round"/></svg>`,
      "fine-arts": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#1D0B2B"/><path d="M148 54C100 54 68 88 68 124C68 156 96 176 128 176C146 176 154 162 154 150C154 136 168 134 182 138C206 144 228 124 228 100C228 72 192 54 148 54Z" fill="#2A113F" stroke="#2DD4BF" stroke-width="3" class="anim-float"/><circle cx="114" cy="94" r="10" fill="#FB7185"/><circle cx="152" cy="80" r="10" fill="#FBBF24"/><circle cx="188" cy="96" r="10" fill="#2DD4BF"/><circle cx="112" cy="134" r="10" fill="#C084FC"/><path d="M254 170L298 56" stroke="#FDE68A" stroke-width="7" stroke-linecap="round" class="anim-tilt"/><path d="M40 192Q140 174 240 192T340 192" stroke="#F472B6" stroke-width="3" class="anim-wave"/></svg>`,
      "architecture": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#161838"/><rect x="44" y="34" width="272" height="152" rx="10" fill="#1D1F4B" stroke="#818CF8" stroke-opacity="0.45" stroke-dasharray="5 5"/><path d="M84 162V96L152 60L214 96V162H84Z" fill="#FDBA74" fill-opacity="0.16" stroke="#FDBA74" stroke-width="3"/><path d="M124 162V118H174V162" stroke="#38BDF8" stroke-width="3"/><circle cx="264" cy="108" r="34" stroke="#FDBA74" stroke-width="2" stroke-dasharray="6 4" class="anim-spin"/><polygon points="228,162 296,162 296,74" fill="#818CF8" fill-opacity="0.22" stroke="#A5B4FC" stroke-width="3"/></svg>`,
      "arts": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#150B29"/><g class="anim-float"><path d="M72 68C110 54 150 60 180 82C210 60 250 54 288 68V162C250 148 210 154 180 174C150 154 110 148 72 162V68Z" fill="#2E1344" stroke="#C084FC" stroke-width="3"/><path d="M180 82V174" stroke="#FDE68A" stroke-width="2.5"/><path d="M98 94H154 M98 114H148 M206 94H262 M206 114H256" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/></g><circle cx="64" cy="46" r="4" fill="#FDE68A" class="anim-pulse"/><circle cx="300" cy="44" r="5" fill="#C084FC" class="anim-pulse"/></svg>`,
      "education": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#0D1830"/><rect x="52" y="46" width="196" height="124" rx="10" fill="#172B4D" stroke="#38BDF8" stroke-width="2"/><path d="M84 94H188 M84 118H164" stroke="#F8FAFC" stroke-width="4" stroke-linecap="round"/><g class="anim-float"><polygon points="274,78 320,96 274,114 228,96" fill="#F59E0B"/><path d="M244 104V128C244 136 304 136 304 128V104" fill="#38BDF8"/></g><circle cx="274" cy="54" r="12" fill="#FDE68A" class="anim-orbit"/></svg>`,
      "science": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#0A1130"/><g class="anim-spin"><ellipse cx="144" cy="110" rx="76" ry="30" transform="rotate(32 144 110)" stroke="#5EEAD4" stroke-width="2.5"/><ellipse cx="144" cy="110" rx="76" ry="30" transform="rotate(-32 144 110)" stroke="#818CF8" stroke-width="2.5"/></g><circle cx="144" cy="110" r="14" fill="#FDE68A" class="anim-pulse"/><path d="M262 56H294 M270 56V98L244 156C240 166 246 174 256 174H300C310 174 316 166 312 156L286 98V56" stroke="#5EEAD4" stroke-width="3" fill="#5EEAD4" fill-opacity="0.16"/></svg>`,
      "media": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#170826"/><rect x="74" y="68" width="150" height="92" rx="12" fill="#3D0E2F" stroke="#F472B6" stroke-width="2.5"/><polygon points="224,96 278,66 278,162 224,132" fill="#F472B6"/><circle cx="118" cy="114" r="22" fill="#090D1E" stroke="#FDE68A" stroke-width="2"/><polygon points="113,104 131,114 113,124" fill="#FDE68A" class="anim-pulse"/><circle cx="118" cy="46" r="20" stroke="#FDE68A" stroke-width="4" stroke-dasharray="8 6" class="anim-spin"/><circle cx="168" cy="46" r="20" stroke="#38BDF8" stroke-width="4" stroke-dasharray="8 6" class="anim-spin-rev"/></svg>`,
      "marine-aviation": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#06152B"/><circle cx="276" cy="70" r="34" stroke="#38BDF8" stroke-opacity="0.35" stroke-dasharray="4 4" stroke-width="2" class="anim-spin"/><path d="M56 146H256L288 122H106L56 146Z" fill="#0EA5E9"/><rect x="136" y="96" width="66" height="26" rx="4" fill="#F59E0B"/><path d="M38 166Q95 152 150 166T260 166T325 166" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" class="anim-wave"/><path d="M180 62L264 46L220 82L236 100L204 86L180 62Z" fill="#FDE68A" class="anim-float"/></svg>`,
      "fashion-textile": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#1F0922"/><g class="anim-wave"><path d="M24 148Q95 110 176 148T336 148" stroke="#F472B6" stroke-width="5" stroke-linecap="round"/><path d="M24 170Q95 132 176 170T336 170" stroke="#FDE68A" stroke-width="3.5" stroke-linecap="round"/></g><path d="M180 50L154 78L168 134H192L206 78L180 50Z" fill="#F472B6" fill-opacity="0.35" stroke="#F472B6" stroke-width="3" class="anim-float"/><circle cx="96" cy="72" r="22" stroke="#FDE68A" stroke-dasharray="5 4" stroke-width="2.5" class="anim-spin"/><circle cx="272" cy="76" r="18" stroke="#38BDF8" stroke-width="2.5" class="anim-pulse"/></svg>`,
      "biotech": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#0B2229"/><g class="anim-wave"><path d="M88 46C128 84 128 136 88 174 M144 46C104 84 104 136 144 174" stroke="#34D399" stroke-width="4" stroke-linecap="round"/><path d="M98 70H134 M94 110H138 M98 150H134" stroke="#A78BFA" stroke-width="3" stroke-linecap="round"/></g><circle cx="248" cy="110" r="46" stroke="#34D399" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="6 5" class="anim-spin"/><circle cx="248" cy="110" r="24" fill="#8B5CF6" fill-opacity="0.35" stroke="#34D399" stroke-width="3" class="anim-orbit"/><circle cx="298" cy="64" r="10" fill="#34D399" class="anim-pulse"/></svg>`,
      "sports-yoga": `<svg viewBox="0 0 360 220" fill="none"><rect width="360" height="220" rx="14" fill="#0A2528"/><circle cx="180" cy="112" r="76" stroke="#FB923C" stroke-opacity="0.38" stroke-width="2" stroke-dasharray="6 5" class="anim-spin"/><circle cx="180" cy="112" r="48" stroke="#2DD4BF" stroke-width="2.5" class="anim-orbit"/><circle cx="180" cy="68" r="14" fill="#FDE68A" class="anim-pulse"/><path d="M132 146C150 118 210 118 228 146" stroke="#FB923C" stroke-width="6" stroke-linecap="round"/><path d="M116 122L180 96L244 122" stroke="#2DD4BF" stroke-width="4.5" stroke-linecap="round"/></svg>`
    };
    return art[deptId] || art["engineering"];
  }

  // =========================================================================
  // Global UI: Language, Dropdown, Mobile Nav, Shortlist Drawer, Footer
  // =========================================================================
  function applyTranslations() {
    document.documentElement.lang = state.lang === "ta" ? "ta" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    const pillEn = document.getElementById("langPillEn");
    const pillTa = document.getElementById("langPillTa");
    if (pillEn && pillTa) {
      pillEn.classList.toggle("lang-pill-active", state.lang === "en");
      pillTa.classList.toggle("lang-pill-active", state.lang === "ta");
    }
  }

  function renderDeptDropdownAndFooter() {
    const depts = getDepartments();
    const menu = document.getElementById("deptDropdownMenu");
    if (menu) {
      menu.innerHTML = depts.map((d) => {
        const meta = d[state.lang] || d.en;
        const vis = getDeptVisual(d);
        return `<a href="department.html?dept=${encodeURIComponent(d.id)}" class="dept-menu-item"><span>${vis.icon}</span><span>${escapeHtml(meta.name)}</span></a>`;
      }).join("");
    }
    const footer = document.getElementById("footerDeptLinks");
    if (footer) {
      footer.innerHTML = depts.map((d) => {
        const meta = d[state.lang] || d.en;
        const vis = getDeptVisual(d);
        return `<a href="department.html?dept=${encodeURIComponent(d.id)}">${vis.icon} ${escapeHtml(meta.name)}</a>`;
      }).join("");
    }
  }

  function populateDistrictSelect(selectEl, includePlaceholderKey) {
    if (!selectEl) return;
    const prev = selectEl.value;
    const districts = getDistricts();
    let html = "";
    if (includePlaceholderKey) {
      html += `<option value="">${escapeHtml(t(includePlaceholderKey))}</option>`;
    }
    districts.forEach((d) => {
      const label = state.lang === "ta" ? `${d.ta} (${d.en})` : d.en;
      html += `<option value="${escapeHtml(d.en)}">${escapeHtml(label)}</option>`;
    });
    selectEl.innerHTML = html;
    if (prev && Array.from(selectEl.options).some((o) => o.value === prev)) {
      selectEl.value = prev;
    }
  }

  function toggleShortlist(courseId) {
    const idx = state.shortlist.indexOf(courseId);
    if (idx >= 0) {
      state.shortlist.splice(idx, 1);
    } else {
      state.shortlist.push(courseId);
    }
    saveShortlist();
    renderCurrentPage();
  }

  function updateShortlistUI() {
    const countEl = document.getElementById("shortlistCount");
    if (countEl) countEl.textContent = String(state.shortlist.length);

    const body = document.getElementById("shortlistDrawerBody");
    if (!body) return;
    if (state.shortlist.length === 0) {
      body.innerHTML = `<p style="color:var(--ink-muted); font-size:0.9rem;">${escapeHtml(t("shortlistEmpty"))}</p>`;
      return;
    }

    body.innerHTML = state.shortlist.map((cid) => {
      const c = getCourseById(cid);
      if (!c) return "";
      const cMeta = c[state.lang] || c.en;
      const d = getDeptById(c.department);
      const dMeta = d ? (d[state.lang] || d.en) : { name: c.department };
      return `
        <div class="drawer-item">
          <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
            <span class="${c.level === "UG" ? "pill-ug" : "pill-pg"}">${c.level} • ${escapeHtml(cMeta.shortCode)}</span>
            <small style="color:var(--ink-muted);">${escapeHtml(dMeta.name)}</small>
          </div>
          <strong style="display:block; margin:6px 0; color:#FFFFFF;">${escapeHtml(cMeta.title)}</strong>
          <div style="display:flex; gap:8px;">
            <a href="course.html?id=${encodeURIComponent(c.id)}" class="btn-primary" style="padding:6px 12px; font-size:0.78rem; flex:1;">${escapeHtml(t("drawerOpen"))}</a>
            <button type="button" class="btn-secondary drawer-remove-btn" data-remove-id="${escapeHtml(c.id)}" style="padding:6px 10px; font-size:0.78rem;">${escapeHtml(t("drawerRemove"))}</button>
          </div>
        </div>
      `;
    }).join("");

    body.querySelectorAll(".drawer-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleShortlist(btn.getAttribute("data-remove-id"));
      });
    });
  }

  function wireGlobalControls() {
    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "en" ? "ta" : "en";
        localStorage.setItem(STORAGE_LANG, state.lang);
        applyTranslations();
        renderDeptDropdownAndFooter();
        renderCurrentPage();
        updateShortlistUI();
      });
    }

    const dropWrap = document.getElementById("deptDropdownWrap");
    const dropBtn = document.getElementById("deptDropdownBtn");
    if (dropWrap && dropBtn) {
      dropBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropWrap.classList.toggle("open");
      });
      document.addEventListener("click", () => dropWrap.classList.remove("open"));
    }

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");
    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("mobile-open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const drawer = document.getElementById("shortlistDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const openBtn = document.getElementById("openShortlistBtn");
    const closeBtn = document.getElementById("closeShortlistBtn");
    const setDrawer = (open) => {
      if (drawer) drawer.classList.toggle("open", open);
      if (backdrop) backdrop.classList.toggle("open", open);
    };
    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
  }

  function renderCourseMiniCard(c) {
    const meta = c[state.lang] || c.en;
    const d = getDeptById(c.department);
    const dMeta = d ? (d[state.lang] || d.en) : { name: c.department };
    const saved = state.shortlist.includes(c.id);
    return `
      <article class="glass-card course-card">
        <div>
          <div class="course-card-badges">
            <span class="${c.level === "UG" ? "pill-ug" : "pill-pg"}">${c.level} • ${escapeHtml(meta.duration)}</span>
            <span class="course-code-badge">${escapeHtml(meta.shortCode)}</span>
          </div>
          <h3 class="course-card-title">${escapeHtml(meta.title)}</h3>
          <p class="course-card-desc">${escapeHtml(meta.overview)}</p>
          <div class="course-card-meta">
            <div><strong>${escapeHtml(dMeta.name)}</strong></div>
            <div><strong>${escapeHtml(t("cardEligLabel"))}</strong> ${escapeHtml(meta.eligibility)}</div>
            <div><strong>${escapeHtml(t("cardModeLabel"))}</strong> ${escapeHtml(meta.admissionProcess)}</div>
          </div>
        </div>
        <div class="course-card-actions">
          <a href="course.html?id=${encodeURIComponent(c.id)}" class="btn-primary">${escapeHtml(t("cardViewCourseBtn"))}</a>
          <button type="button" class="btn-secondary save-btn-icon ${saved ? "saved" : ""}" data-save-course="${escapeHtml(c.id)}">
            ${escapeHtml(saved ? t("cardSavedBtn") : t("cardSaveBtn"))}
          </button>
        </div>
      </article>
    `;
  }

  function bindSaveButtons(root) {
    if (!root) return;
    root.querySelectorAll("[data-save-course]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleShortlist(btn.getAttribute("data-save-course"));
      });
    });
  }

  // =========================================================================
  // Home Page Renderer
  // =========================================================================
  function renderHomePage() {
    const depts = getDepartments();
    const bento = document.getElementById("deptBentoGrid");
    const featuredIdx = new Set([0, 1, 5, 6, 10, 11]); // 2-3-2-3-2-3 on 6-col grid

    if (bento) {
      bento.innerHTML = depts.map((d, idx) => {
        const meta = d[state.lang] || d.en;
        const vis = getDeptVisual(d);
        const counts = getDeptCourseCounts(d.id);
        const cls = featuredIdx.has(idx) ? "glass-card dept-card bento-featured" : "glass-card dept-card";
        return `
          <a href="department.html?dept=${encodeURIComponent(d.id)}" class="${cls}" style="--dept-accent:${vis.color};">
            <div>
              <div class="dept-card-top">
                <span class="dept-icon-badge" style="font-size:1.5rem;">${vis.icon}</span>
                <div class="dept-counts">
                  <span class="pill-ug">${counts.ug} ${escapeHtml(t("deptUgLabel"))}</span>
                  <span class="pill-pg">${counts.pg} ${escapeHtml(t("deptPgLabel"))}</span>
                </div>
              </div>
              <h3 class="dept-card-title">${escapeHtml(meta.name)}</h3>
              <p class="dept-card-tagline">${escapeHtml(meta.tagline)}</p>
              <div class="dept-tags-row">
                ${(meta.careerTags || []).slice(0, 3).map((tag) => `<span class="pill-tag">${escapeHtml(tag)}</span>`).join("")}
              </div>
            </div>
            <div class="dept-card-footer">
              <span>${escapeHtml(meta.admissionBody)}</span>
              <span>${escapeHtml(t("deptExploreBtn"))}</span>
            </div>
          </a>
        `;
      }).join("");
    }

    // Populate matcher district & home quick city select
    const mDist = document.getElementById("matcherDistrict");
    if (mDist) {
      const prev = mDist.value || "all";
      let html = `<option value="all">${escapeHtml(t("distAny"))}</option>`;
      getDistricts().forEach((d) => {
        const label = state.lang === "ta" ? `${d.ta} (${d.en})` : d.en;
        html += `<option value="${escapeHtml(d.en)}">${escapeHtml(label)}</option>`;
      });
      mDist.innerHTML = html;
      mDist.value = prev;
    }
    populateDistrictSelect(document.getElementById("homeQuickCitySelect"), "selectCityPlaceholder");
    runSearch();
  }

  function runSearch() {
    const input = document.getElementById("globalSearchInput");
    const panel = document.getElementById("searchResultsPanel");
    const grid = document.getElementById("searchResultsGrid");
    const countBadge = document.getElementById("searchCountBadge");
    const clearBtn = document.getElementById("searchClearBtn");
    if (!input || !panel || !grid) return;

    const q = input.value.trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle("visible", q.length > 0);
    if (q.length < 2) {
      panel.classList.remove("active");
      grid.innerHTML = "";
      return;
    }

    const matches = getCourses().filter((c) => {
      const dept = getDeptById(c.department);
      const enCols = getCourseColleges(c, "en");
      const taCols = getCourseColleges(c, "ta");
      const hay = [
        c.en.title, c.en.shortCode, c.en.overview, c.en.admissionProcess,
        c.ta.title, c.ta.shortCode, c.ta.overview,
        dept ? dept.en.name + " " + dept.ta.name : "",
        enCols.map((col) => `${col.name} ${col.district} ${col.city}`).join(" "),
        taCols.map((col) => `${col.name} ${col.district} ${col.city}`).join(" ")
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    panel.classList.add("active");
    if (countBadge) countBadge.textContent = String(matches.length);
    if (matches.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1; color:var(--ink-muted);">${escapeHtml(t("searchEmpty"))}</p>`;
    } else {
      grid.innerHTML = matches.slice(0, 12).map(renderCourseMiniCard).join("");
      bindSaveButtons(grid);
    }
  }

  function runMatcher() {
    const qual = document.getElementById("matcherQual").value;
    const interest = document.getElementById("matcherInterest").value;
    const styleEl = document.getElementById("matcherLearningStyle");
    const learnStyle = styleEl ? styleEl.value : "all";
    const district = document.getElementById("matcherDistrict").value;
    const wrap = document.getElementById("matcherResultsWrap");
    const grid = document.getElementById("matcherResultsGrid");
    const badge = document.getElementById("matcherCountBadge");

    const allowedQuals = QUAL_MATCH_MAP[qual] || [qual];
    let filtered = getCourses().filter((c) =>
      c.qualificationTags.some((qt) => allowedQuals.includes(qt))
    );
    if (interest !== "all") {
      const allowedInts = INT_MATCH_MAP[interest] || [interest];
      filtered = filtered.filter((c) =>
        c.interestTags.some((it) => allowedInts.includes(it))
      );
    }
    if (learnStyle !== "all" && LEARNING_STYLE_DEPTS[learnStyle]) {
      const targetDepts = LEARNING_STYLE_DEPTS[learnStyle];
      const styled = filtered.filter((c) => targetDepts.includes(c.department));
      if (styled.length > 0) filtered = styled;
    }

    let note = "";
    if (district !== "all") {
      const inDist = filtered.filter((c) =>
        getCourseColleges(c, "en").some((col) => col.district === district)
      );
      if (inDist.length > 0) {
        filtered = inDist;
      } else {
        note = `<p style="grid-column:1/-1; color:#FDE68A; font-size:0.86rem; margin:0 0 6px;">${escapeHtml(t("matcherNearbyHint"))} ${escapeHtml(district)}</p>`;
      }
    }

    wrap.classList.add("active");
    badge.textContent = String(filtered.length);
    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1; color:var(--ink-muted);">${escapeHtml(t("matcherNoResults"))}</p>`;
    } else {
      grid.innerHTML = note + filtered.slice(0, 12).map(renderCourseMiniCard).join("");
      bindSaveButtons(grid);
    }
  }

  function bindHomeEvents() {
    const searchInput = document.getElementById("globalSearchInput");
    const clearBtn = document.getElementById("searchClearBtn");
    if (searchInput) searchInput.addEventListener("input", runSearch);
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        runSearch();
      });
    }

    const submitBtn = document.getElementById("matcherSubmitBtn");
    const resetBtn = document.getElementById("matcherResetBtn");
    if (submitBtn) submitBtn.addEventListener("click", runMatcher);
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        document.getElementById("matcherInterest").value = "all";
        const styleEl = document.getElementById("matcherLearningStyle");
        if (styleEl) styleEl.value = "all";
        document.getElementById("matcherDistrict").value = "all";
        document.getElementById("matcherResultsWrap").classList.remove("active");
      });
    }

    const detectBtn = document.getElementById("homeDetectGoBtn");
    if (detectBtn) {
      detectBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
          window.location.href = "nearby.html";
          return;
        }
        detectBtn.textContent = t("gpsLocating");
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            saveOrigin({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              labelEn: "Your GPS Location",
              labelTa: "உங்கள் GPS இருப்பிடம்",
              isCustom: true
            });
            window.location.href = "nearby.html";
          },
          () => {
            window.location.href = "nearby.html";
          },
          { timeout: 8000 }
        );
      });
    }

    const quickCity = document.getElementById("homeQuickCitySelect");
    if (quickCity) {
      quickCity.addEventListener("change", () => {
        const d = getDistricts().find((x) => x.en === quickCity.value);
        if (d) {
          saveOrigin({ lat: d.lat, lng: d.lng, labelEn: d.en, labelTa: d.ta, isCustom: true });
          window.location.href = "nearby.html";
        }
      });
    }
  }

  // =========================================================================
  // Department Page Renderer
  // =========================================================================
  function renderDepartmentPage() {
    const params = new URLSearchParams(window.location.search);
    const deptId = params.get("dept") || "engineering";
    const dept = getDeptById(deptId);

    const notFound = document.getElementById("deptNotFound");
    const main = document.getElementById("deptMainContent");
    if (!dept) {
      if (notFound) notFound.style.display = "block";
      if (main) main.style.display = "none";
      return;
    }
    if (notFound) notFound.style.display = "none";
    if (main) main.style.display = "block";

    const meta = dept[state.lang] || dept.en;
    const vis = getDeptVisual(dept);
    document.body.setAttribute("data-dept-theme", dept.id);
    document.title = `${meta.name} — CourseNest`;
    document.getElementById("deptCrumbName").textContent = meta.name;

    const bannerCard = document.getElementById("deptBannerCard");
    if (bannerCard) bannerCard.style.setProperty("--dept-accent", vis.color);

    const counts = getDeptCourseCounts(dept.id);
    document.getElementById("deptUgCountPill").textContent = `${counts.ug} ${t("deptUgLabel")}`;
    document.getElementById("deptPgCountPill").textContent = `${counts.pg} ${t("deptPgLabel")}`;
    document.getElementById("deptAdmissionBody").textContent = meta.admissionBody;
    document.getElementById("deptTitle").textContent = `${vis.icon} ${meta.name}`;
    document.getElementById("deptOverview").textContent = meta.overview;
    document.getElementById("deptCareerTags").innerHTML = (meta.careerTags || [])
      .map((tag) => `<span class="pill-tag">${escapeHtml(tag)}</span>`).join("");
    document.getElementById("deptBannerArtwork").innerHTML = getDeptBannerArtwork(dept.id);

    // School Student's Department Discovery Guide
    document.getElementById("guideSchoolGroupValue").textContent = meta.recommendedSchoolGroup || "—";
    document.getElementById("guideStoryText").textContent = meta.storyOverview || meta.overview;
    document.getElementById("guideLoveIfList").innerHTML = (meta.loveIf || [])
      .map((item) => `<li>✓ ${escapeHtml(item)}</li>`).join("");
    document.getElementById("guideFutureScopeText").textContent = meta.futureScope || "—";

    // Toolbar filters
    const distFilter = document.getElementById("deptDistrictFilter");
    if (distFilter) {
      const prev = state.deptDistrict || "all";
      let html = `<option value="all">${escapeHtml(t("districtAll"))}</option>`;
      getDistricts().forEach((d) => {
        const label = state.lang === "ta" ? `${d.ta} (${d.en})` : d.en;
        html += `<option value="${escapeHtml(d.en)}">${escapeHtml(label)}</option>`;
      });
      distFilter.innerHTML = html;
      distFilter.value = prev;
    }

    const switcher = document.getElementById("deptSwitchSelect");
    if (switcher) {
      switcher.innerHTML = getDepartments().map((d) => {
        const dm = d[state.lang] || d.en;
        const dVis = getDeptVisual(d);
        return `<option value="${escapeHtml(d.id)}" ${d.id === dept.id ? "selected" : ""}>${dVis.icon} ${escapeHtml(dm.name)}</option>`;
      }).join("");
    }

    renderDepartmentCourses(dept.id);
  }

  function renderDepartmentCourses(deptId) {
    let deptCourses = getCourses().filter((c) => c.department === deptId);
    if (state.deptDistrict !== "all") {
      deptCourses = deptCourses.filter((c) =>
        getCourseColleges(c, "en").some((col) => col.district === state.deptDistrict)
      );
    }

    const ugList = deptCourses.filter((c) => c.level === "UG");
    const pgList = deptCourses.filter((c) => c.level === "PG");

    const layout = document.getElementById("programsLayout");
    const ugSec = document.getElementById("ugSection");
    const pgSec = document.getElementById("pgSection");
    const noBox = document.getElementById("deptNoCourses");

    layout.classList.toggle("side-by-side", state.deptView === "side");
    ugSec.style.display = state.deptView === "pg" ? "none" : (ugList.length ? "block" : "none");
    pgSec.style.display = state.deptView === "ug" ? "none" : (pgList.length ? "block" : "none");

    document.getElementById("ugFilteredBadge").textContent = `${ugList.length} UG`;
    document.getElementById("pgFilteredBadge").textContent = `${pgList.length} PG`;

    const ugGrid = document.getElementById("ugCoursesGrid");
    const pgGrid = document.getElementById("pgCoursesGrid");
    ugGrid.innerHTML = ugList.map(renderCourseMiniCard).join("");
    pgGrid.innerHTML = pgList.map(renderCourseMiniCard).join("");
    bindSaveButtons(ugGrid);
    bindSaveButtons(pgGrid);

    const visibleCount = (state.deptView === "pg" ? pgList.length : (state.deptView === "ug" ? ugList.length : deptCourses.length));
    noBox.style.display = visibleCount === 0 ? "block" : "none";
  }

  function bindDepartmentEvents() {
    document.querySelectorAll(".view-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".view-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.deptView = btn.getAttribute("data-view") || "both";
        const params = new URLSearchParams(window.location.search);
        renderDepartmentCourses(params.get("dept") || "engineering");
      });
    });

    const distFilter = document.getElementById("deptDistrictFilter");
    if (distFilter) {
      distFilter.addEventListener("change", () => {
        state.deptDistrict = distFilter.value;
        const params = new URLSearchParams(window.location.search);
        renderDepartmentCourses(params.get("dept") || "engineering");
      });
    }

    const switcher = document.getElementById("deptSwitchSelect");
    if (switcher) {
      switcher.addEventListener("change", () => {
        window.location.href = `department.html?dept=${encodeURIComponent(switcher.value)}`;
      });
    }
  }

  // =========================================================================
  // Course Dossier Page Renderer
  // =========================================================================
  function renderCoursePage() {
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("id");
    const course = getCourseById(courseId) || getCourses()[0];

    const notFound = document.getElementById("courseNotFound");
    const main = document.getElementById("courseMainContent");
    if (!course) {
      notFound.style.display = "block";
      main.style.display = "none";
      return;
    }
    notFound.style.display = "none";
    main.style.display = "block";

    const meta = course[state.lang] || course.en;
    const dept = getDeptById(course.department);
    const deptMeta = dept ? (dept[state.lang] || dept.en) : { name: course.department, careerTags: [] };

    document.title = `${meta.title} — CourseNest`;
    const deptLink = document.getElementById("crumbDeptLink");
    deptLink.textContent = deptMeta.name;
    deptLink.href = `department.html?dept=${encodeURIComponent(course.department)}`;
    document.getElementById("crumbLevelBadge").textContent = course.level;
    document.getElementById("crumbCourseTitle").textContent = meta.shortCode;
    document.getElementById("backToDeptBtn").href = `department.html?dept=${encodeURIComponent(course.department)}`;

    const lvlPill = document.getElementById("courseLevelPill");
    lvlPill.textContent = course.level;
    lvlPill.className = course.level === "UG" ? "pill-ug" : "pill-pg";
    document.getElementById("courseCodePill").textContent = meta.shortCode;
    document.getElementById("courseTitle").textContent = meta.title;
    document.getElementById("courseOverviewHero").textContent = meta.overview;
    document.getElementById("courseOverviewBody").textContent = meta.overview;

    const saveBtn = document.getElementById("saveShortlistBtn");
    const isSaved = state.shortlist.includes(course.id);
    saveBtn.textContent = isSaved ? t("savedShortlistBtn") : t("saveShortlistBtn");
    saveBtn.classList.toggle("saved", isSaved);

    document.getElementById("snapLevelVal").textContent = course.level;
    document.getElementById("snapDurationVal").textContent = meta.duration;
    document.getElementById("snapSemestersVal").textContent = String(meta.semesters);
    document.getElementById("snapMediumVal").textContent = meta.medium;
    document.getElementById("snapTypeVal").textContent = meta.programType;

    document.getElementById("eligStreamVal").textContent = meta.eligibility;
    document.getElementById("eligCutoffVal").textContent = meta.cutoffInfo;
    document.getElementById("eligAdmissionVal").textContent = meta.admissionProcess;

    // Visual Semester Roadmap Timeline
    const roadmap = document.getElementById("semesterRoadmap");
    roadmap.innerHTML = (meta.semesterSubjects || []).map((block, i) => `
      <div class="roadmap-step" data-step="${i + 1}">
        <h3 class="roadmap-phase-title">${escapeHtml(block.phase)}</h3>
        <div class="subject-chips">
          ${(block.subjects || []).map((s) => `<span class="subject-chip">${escapeHtml(s)}</span>`).join("")}
        </div>
      </div>
    `).join("");

    document.getElementById("practicalExposureVal").textContent = meta.practicalExposure;
    document.getElementById("courseDeptTags").innerHTML = (deptMeta.careerTags || [])
      .map((tag) => `<span class="pill-tag">${escapeHtml(tag)}</span>`).join("");

    document.getElementById("careerRolesList").innerHTML = (meta.careerRoles || [])
      .map((r) => `<span class="subject-chip">${escapeHtml(r)}</span>`).join("");
    document.getElementById("careerRecruitersVal").textContent = meta.recruiters;
    document.getElementById("careerSalaryVal").textContent = meta.salaryRange;
    document.getElementById("careerHigherVal").textContent = meta.higherStudies;

    populateDistrictSelect(document.getElementById("courseCitySelect"), "selectCityPlaceholder");
    renderCourseColleges(course);
  }

  function renderCourseColleges(course) {
    document.getElementById("courseActiveOrigin").textContent = originLabel();
    const noteEl = document.getElementById("courseOriginNote");
    if (noteEl) noteEl.style.display = state.origin.isCustom ? "none" : "block";

    const rows = getCourseColleges(course, state.lang).map((info) => {
      const km = haversineKm(state.origin.lat, state.origin.lng, info.lat, info.lng);
      return { info, km };
    }).sort((a, b) => a.km - b.km);

    const maxR = state.courseRadius === "all" ? Infinity : Number(state.courseRadius);
    const filtered = rows.filter((r) => r.km <= maxR);

    const tbody = document.getElementById("courseCollegesBody");
    const noBox = document.getElementById("courseNoColleges");
    if (filtered.length === 0) {
      tbody.innerHTML = "";
      noBox.style.display = "block";
      return;
    }
    noBox.style.display = "none";

    tbody.innerHTML = filtered.map(({ info, km }) => {
      const zone = getZoneInfo(km);
      return `
        <tr>
          <td>
            <span class="col-name-strong">${escapeHtml(info.name)}</span>
            <span class="col-address-text">${escapeHtml(t("colEstLabel"))} ${escapeHtml(info.establishedYear || "")} • ${escapeHtml(info.city)}, ${escapeHtml(info.district)} • ${escapeHtml(info.address)}</span>
          </td>
          <td>
            <strong style="color:#FFFFFF;">${escapeHtml(info.type)}</strong><br/>
            <small style="color:var(--ink-muted);">${escapeHtml(info.universityAffiliation || info.affiliation)}</small>
          </td>
          <td>
            <span class="pill-pg">${escapeHtml(info.nirfOrNaac)}</span><br/>
            <small style="display:inline-block; margin-top:5px; color:var(--ink-secondary);">${escapeHtml(info.notableFor || "")}</small>
          </td>
          <td>${escapeHtml(info.admissionEntrance || info.admissionMode)}</td>
          <td>
            <span class="dist-badge ${zone.cls}">${km.toFixed(1)} km • ${escapeHtml(zone.text)}</span>
            <div class="col-links-row">
              <a href="${escapeHtml(info.website)}" target="_blank" rel="noopener noreferrer" class="col-link-pill">${escapeHtml(t("websiteBtn"))}</a>
              <a href="${escapeHtml(formatMapsUrl(info))}" target="_blank" rel="noopener noreferrer" class="col-link-pill">${escapeHtml(t("mapsBtn"))}</a>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  function bindCourseEvents() {
    const params = new URLSearchParams(window.location.search);
    const getActiveCourse = () => getCourseById(params.get("id")) || getCourses()[0];

    const saveBtn = document.getElementById("saveShortlistBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const c = getActiveCourse();
        if (c) toggleShortlist(c.id);
      });
    }

    const printBtn = document.getElementById("printCourseBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const gpsBtn = document.getElementById("courseGpsBtn");
    if (gpsBtn) {
      gpsBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
          alert(t("gpsError"));
          return;
        }
        gpsBtn.textContent = t("gpsLocating");
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            gpsBtn.textContent = t("gpsBtn");
            saveOrigin({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              labelEn: "Your GPS Location",
              labelTa: "உங்கள் GPS இருப்பிடம்",
              isCustom: true
            });
            renderCourseColleges(getActiveCourse());
          },
          () => {
            gpsBtn.textContent = t("gpsBtn");
            alert(t("gpsError"));
          },
          { timeout: 8000 }
        );
      });
    }

    const citySel = document.getElementById("courseCitySelect");
    if (citySel) {
      citySel.addEventListener("change", () => {
        const d = getDistricts().find((x) => x.en === citySel.value);
        if (d) {
          saveOrigin({ lat: d.lat, lng: d.lng, labelEn: d.en, labelTa: d.ta, isCustom: true });
          renderCourseColleges(getActiveCourse());
        }
      });
    }

    const radSel = document.getElementById("courseRadiusSelect");
    if (radSel) {
      radSel.addEventListener("change", () => {
        state.courseRadius = radSel.value;
        renderCourseColleges(getActiveCourse());
      });
    }
  }

  // =========================================================================
  // Nearby Radar Page Renderer
  // =========================================================================
  function renderNearbyPage() {
    populateDistrictSelect(document.getElementById("nearbyDistrictSelect"), "selectCityPlaceholder");
    const deptFilter = document.getElementById("nearbyDeptFilter");
    if (deptFilter) {
      const prev = state.nearbyDept || "all";
      let html = `<option value="all">${escapeHtml(t("deptAll"))}</option>`;
      getDepartments().forEach((d) => {
        const meta = d[state.lang] || d.en;
        const vis = getDeptVisual(d);
        html += `<option value="${escapeHtml(d.id)}">${vis.icon} ${escapeHtml(meta.name)}</option>`;
      });
      deptFilter.innerHTML = html;
      deptFilter.value = prev;
    }
    renderNearbyResults();
  }

  function renderNearbyResults() {
    document.getElementById("nearbyActiveOrigin").textContent = originLabel();
    const radValEl = document.getElementById("nearbyRadiusValue");
    if (radValEl) {
      radValEl.textContent = state.nearbyAllTn ? t("sliderAllTn") : `${state.nearbyRadius} km`;
    }

    // Index courses per college ID
    const collegeCourses = {};
    getCourses().forEach((c) => {
      getCourseColleges(c, "en").forEach((colRef) => {
        const id = colRef.id;
        if (!collegeCourses[id]) collegeCourses[id] = [];
        collegeCourses[id].push(c);
      });
    });

    const maxKm = state.nearbyAllTn ? Infinity : state.nearbyRadius;

    const list = getCollegesList().map((colObj) => {
      const locMeta = colObj[state.lang] || colObj.en || {};
      const info = {
        id: colObj.id,
        lat: colObj.lat,
        lng: colObj.lng,
        district: colObj.district,
        city: colObj.city,
        website: colObj.website,
        ...locMeta
      };
      const km = haversineKm(state.origin.lat, state.origin.lng, info.lat, info.lng);
      let courses = collegeCourses[colObj.id] || [];
      if (state.nearbyLevel !== "all") {
        courses = courses.filter((c) => c.level === state.nearbyLevel);
      }
      if (state.nearbyDept !== "all") {
        courses = courses.filter((c) => c.department === state.nearbyDept);
      }
      return { info, km, courses };
    }).filter((item) => {
      if (item.km > maxKm) return false;
      if ((state.nearbyLevel !== "all" || state.nearbyDept !== "all") && item.courses.length === 0) {
        return false;
      }
      return true;
    }).sort((a, b) => a.km - b.km);

    document.getElementById("nearbyCountPill").textContent = `${list.length} ${t("nearbyFoundLabel")}`;

    const grid = document.getElementById("nearbyCollegesGrid");
    const empty = document.getElementById("nearbyEmpty");
    if (list.length === 0) {
      grid.innerHTML = "";
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";

    grid.innerHTML = list.map(({ info, km, courses }) => {
      const zone = getZoneInfo(km);
      return `
        <article class="glass-card nearby-college-card">
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:8px;">
              <span class="dist-badge ${zone.cls}">${km.toFixed(1)} km • ${escapeHtml(zone.text)}</span>
              <span class="pill-pg">${escapeHtml(info.naacOrNirf)}</span>
            </div>
            <h3 style="margin:0 0 4px; font-size:1.05rem; color:#FFFFFF;">${escapeHtml(info.name)}</h3>
            <p style="margin:0 0 6px; font-size:0.81rem; color:var(--ink-muted);">
              ${escapeHtml(t("colEstLabel"))} ${escapeHtml(info.establishedYear || "")} • ${escapeHtml(info.city)}, ${escapeHtml(info.district)} • ${escapeHtml(info.type)}
            </p>
            <p style="margin:0 0 8px; font-size:0.79rem; color:var(--ink-secondary);">
              ${escapeHtml(info.universityAffiliation || info.affiliation)} — ${escapeHtml(info.notableFor || "")}
            </p>
            <div>
              <small style="font-weight:700; color:var(--accent-primary);">${escapeHtml(t("nearbyCoursesOffered"))}</small>
              <div class="nearby-course-links">
                ${courses.slice(0, 5).map((c) => {
                  const cm = c[state.lang] || c.en;
                  return `<a href="course.html?id=${encodeURIComponent(c.id)}" class="nearby-course-chip">${c.level}: ${escapeHtml(cm.shortCode)}</a>`;
                }).join("")}
              </div>
            </div>
          </div>
          <div class="col-links-row" style="padding-top:10px; border-top:1px solid var(--surface-border);">
            <a href="${escapeHtml(info.website)}" target="_blank" rel="noopener noreferrer" class="col-link-pill">${escapeHtml(t("websiteBtn"))}</a>
            <a href="${escapeHtml(formatMapsUrl(info))}" target="_blank" rel="noopener noreferrer" class="col-link-pill">${escapeHtml(t("mapsBtn"))}</a>
          </div>
        </article>
      `;
    }).join("");
  }

  function bindNearbyEvents() {
    const gpsBtn = document.getElementById("nearbyGpsBtn");
    if (gpsBtn) {
      gpsBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
          alert(t("gpsError"));
          return;
        }
        gpsBtn.textContent = t("gpsLocating");
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            gpsBtn.textContent = t("gpsBtn");
            saveOrigin({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              labelEn: "Your GPS Location",
              labelTa: "உங்கள் GPS இருப்பிடம்",
              isCustom: true
            });
            renderNearbyResults();
          },
          () => {
            gpsBtn.textContent = t("gpsBtn");
            alert(t("gpsError"));
          },
          { timeout: 8000 }
        );
      });
    }

    const distSel = document.getElementById("nearbyDistrictSelect");
    if (distSel) {
      distSel.addEventListener("change", () => {
        const d = getDistricts().find((x) => x.en === distSel.value);
        if (d) {
          saveOrigin({ lat: d.lat, lng: d.lng, labelEn: d.en, labelTa: d.ta, isCustom: true });
          renderNearbyResults();
        }
      });
    }

    const slider = document.getElementById("nearbyRadiusSlider");
    const allTn = document.getElementById("nearbyAllTnToggle");
    if (slider) {
      slider.addEventListener("input", () => {
        state.nearbyRadius = Number(slider.value);
        state.nearbyAllTn = false;
        if (allTn) allTn.checked = false;
        renderNearbyResults();
      });
    }
    if (allTn) {
      allTn.addEventListener("change", () => {
        state.nearbyAllTn = allTn.checked;
        renderNearbyResults();
      });
    }

    const lvlSel = document.getElementById("nearbyLevelFilter");
    if (lvlSel) {
      lvlSel.addEventListener("change", () => {
        state.nearbyLevel = lvlSel.value;
        renderNearbyResults();
      });
    }

    const deptSel = document.getElementById("nearbyDeptFilter");
    if (deptSel) {
      deptSel.addEventListener("change", () => {
        state.nearbyDept = deptSel.value;
        renderNearbyResults();
      });
    }
  }

  function renderCurrentPage() {
    const page = document.body.getAttribute("data-page");
    if (page === "home") renderHomePage();
    else if (page === "department") renderDepartmentPage();
    else if (page === "course") renderCoursePage();
    else if (page === "nearby") renderNearbyPage();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations();
    renderDeptDropdownAndFooter();
    wireGlobalControls();
    updateShortlistUI();

    const page = document.body.getAttribute("data-page");
    renderCurrentPage();
    if (page === "home") bindHomeEvents();
    else if (page === "department") bindDepartmentEvents();
    else if (page === "course") bindCourseEvents();
    else if (page === "nearby") bindNearbyEvents();
  });
})();
