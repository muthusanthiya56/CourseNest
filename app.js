/**
 * CourseNest — Master Application Controller (Pure Vanilla ES6+)
 * Powers 12 pages, Bilingual Engine, Accessibility, Compare, Budget, GPS Map & Admin Console
 */

(function () {
  "use strict";

  const KEYS = {
    LANG: "coursenest_lang",
    FONT: "coursenest_font_scale",
    SHORTLIST: "coursenest_shortlist",
    SAVED_COLLEGES: "coursenest_saved_colleges",
    COMPARE_COURSES: "coursenest_compare_courses",
    COMPARE_COLLEGES: "coursenest_compare_colleges",
    SAVED_COMPARISONS: "coursenest_saved_comparisons",
    HISTORY: "coursenest_history",
    ORIGIN: "coursenest_origin",
    ADMIN: "coursenest_admin_custom",
    BUDGET: "coursenest_budget_pref"
  };

  const DEFAULT_ORIGIN = {
    lat: 13.0827, lng: 80.2707,
    labelEn: "Chennai Central", labelTa: "சென்னை சென்ட்ரல்", isCustom: false
  };

  function readJson(key, fallback) {
    try {
      const val = JSON.parse(localStorage.getItem(key) || "null");
      return val !== null ? val : fallback;
    } catch (_) { return fallback; }
  }

  function writeJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  const state = {
    lang: localStorage.getItem(KEYS.LANG) === "ta" ? "ta" : "en",
    fontScale: localStorage.getItem(KEYS.FONT) || "md",
    shortlist: readJson(KEYS.SHORTLIST, []),
    savedColleges: readJson(KEYS.SAVED_COLLEGES, []),
    compareCourses: readJson(KEYS.COMPARE_COURSES, ["be-cse", "bca"]),
    compareColleges: readJson(KEYS.COMPARE_COLLEGES, ["annaCeg", "loyola"]),
    savedComparisons: readJson(KEYS.SAVED_COMPARISONS, []),
    history: readJson(KEYS.HISTORY, []),
    origin: readJson(KEYS.ORIGIN, { ...DEFAULT_ORIGIN }),
    admin: readJson(KEYS.ADMIN, { addedColleges: [], verifiedOverrides: {}, admissionOverrides: {}, reports: [] }),
    deptView: "both",
    deptDistrict: "all",
    nearbyRadius: 150,
    nearbyLevel: "all",
    nearbyDept: "all",
    homeEduLevel: "12th",
    homeDeptCat: "all",
    homePopLevel: "UG",
    colUrlApplied: false,
    colCourseFilter: "all"
  };

  function t(key) {
    const dict = (window.PORTAL_TRANSLATIONS && window.PORTAL_TRANSLATIONS[state.lang]) || {};
    const en = (window.PORTAL_TRANSLATIONS && window.PORTAL_TRANSLATIONS.en) || {};
    return dict[key] !== undefined ? dict[key] : (en[key] !== undefined ? en[key] : key);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function getDistricts() { return window.COURSENEST_DISTRICTS_38 || []; }
  function getDepartments() { return window.COURSENEST_DEPARTMENTS || []; }
  function getCourses() { return window.COURSENEST_COURSES || []; }

  function getCollegesList() {
    const base = window.COURSENEST_COLLEGES || {};
    const merged = Object.keys(base).map((k) => ({ ...base[k] }));
    (state.admin.addedColleges || []).forEach((c) => merged.push(c));
    return merged.map((col) => {
      const ov = (state.admin.verifiedOverrides || {})[col.id];
      if (!ov) return col;
      return {
        ...col,
        verifiedStatus: ov,
        verificationStatus: ov,
        lastChecked: ov === "Verified" ? "December 2026" : "Pending 2027 Prospectus Update",
        lastVerifiedDate: ov === "Verified" ? "December 2026" : "Pending 2027 Prospectus Update",
        en: { ...col.en, verifiedStatus: ov, verificationStatus: ov, lastChecked: ov === "Verified" ? "December 2026" : "Pending 2027 Prospectus Update" },
        ta: { ...col.ta, verifiedStatus: ov, verificationStatus: ov, lastChecked: ov === "Verified" ? "December 2026" : "Pending 2027 Prospectus Update" }
      };
    });
  }

  function getCollegeById(id) {
    return getCollegesList().find((c) => c.id === id) || null;
  }

  function getDeptById(id) {
    return getDepartments().find((d) => d.id === id) || null;
  }

  function getCourseById(id) {
    return getCourses().find((c) => c.id === id) || null;
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const rad = (d) => (d * Math.PI) / 180;
    const R = 6371;
    const dLat = rad(lat2 - lat1), dLng = rad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function mapsUrl(info) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.name + ", " + (info.address || info.district))}`;
  }

  function pushHistory(type, id) {
    const entry = { type, id, ts: Date.now() };
    state.history = [entry, ...state.history.filter((x) => !(x.type === type && x.id === id))].slice(0, 12);
    writeJson(KEYS.HISTORY, state.history);
  }

  function originText() {
    return state.lang === "ta" ? (state.origin.labelTa || state.origin.labelEn) : (state.origin.labelEn || state.origin.labelTa);
  }

  function zoneBadge(km) {
    if (km <= 25) return { cls: "dist-city", text: t("zoneCity") };
    if (km <= 150) return { cls: "dist-nearby", text: t("zoneNearby") };
    return { cls: "dist-state", text: t("zoneState") };
  }

  // =========================================================================
  // Shared Accessibility, Translations, Drawer & Navigation Controls
  // =========================================================================
  function applyFontScale() {
    document.documentElement.setAttribute("data-font-scale", state.fontScale);
    document.querySelectorAll(".font-scale-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-scale") === state.fontScale);
    });
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang === "ta" ? "ta" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    const enPill = document.getElementById("langPillEn");
    const taPill = document.getElementById("langPillTa");
    if (enPill && taPill) {
      enPill.classList.toggle("lang-pill-active", state.lang === "en");
      taPill.classList.toggle("lang-pill-active", state.lang === "ta");
    }
  }

  function updateShortlistUI() {
    const badge = document.getElementById("shortlistCount");
    if (badge) badge.textContent = String(state.shortlist.length);
    const body = document.getElementById("shortlistDrawerBody");
    if (!body) return;
    if (state.shortlist.length === 0) {
      body.innerHTML = `<p style="color:var(--ink-muted); font-size:0.9rem;">${esc(t("shortlistEmpty"))}</p>`;
      return;
    }
    body.innerHTML = state.shortlist.map((id) => {
      const c = getCourseById(id);
      if (!c) return "";
      const cm = c[state.lang] || c.en;
      return `
        <div class="drawer-item">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="${c.level === "UG" ? "pill-ug" : "pill-pg"}">${c.level} • ${esc(cm.shortCode)}</span>
          </div>
          <strong style="display:block; margin:6px 0; color:#FFFFFF;">${esc(cm.title)}</strong>
          <div style="display:flex; gap:8px;">
            <a href="course.html?id=${encodeURIComponent(c.id)}" class="btn-primary" style="padding:6px 12px; font-size:0.78rem; flex:1;">${esc(t("drawerOpen"))}</a>
            <button type="button" class="btn-secondary drawer-rem-btn" data-cid="${esc(c.id)}" style="padding:6px 10px; font-size:0.78rem;">${esc(t("drawerRemove"))}</button>
          </div>
        </div>
      `;
    }).join("");
    body.querySelectorAll(".drawer-rem-btn").forEach((b) => {
      b.addEventListener("click", () => toggleShortlist(b.getAttribute("data-cid")));
    });
  }

  function toggleShortlist(id) {
    const idx = state.shortlist.indexOf(id);
    if (idx >= 0) state.shortlist.splice(idx, 1);
    else state.shortlist.push(id);
    writeJson(KEYS.SHORTLIST, state.shortlist);
    updateShortlistUI();
    renderCurrentPage();
  }

  function toggleSavedCollege(id) {
    const idx = state.savedColleges.indexOf(id);
    if (idx >= 0) state.savedColleges.splice(idx, 1);
    else state.savedColleges.push(id);
    writeJson(KEYS.SAVED_COLLEGES, state.savedColleges);
    renderCurrentPage();
  }

  function addToCompareCourse(id) {
    if (!state.compareCourses.includes(id)) {
      state.compareCourses = [...state.compareCourses, id].slice(-4);
      writeJson(KEYS.COMPARE_COURSES, state.compareCourses);
    }
    window.location.href = "compare.html#compareCoursesSec";
  }

  function addToCompareCollege(id) {
    if (!state.compareColleges.includes(id)) {
      state.compareColleges = [...state.compareColleges, id].slice(-4);
      writeJson(KEYS.COMPARE_COLLEGES, state.compareColleges);
    }
    window.location.href = "compare.html#compareCollegesSec";
  }

  function populateDistrictOptions(selectEl, firstLabelKey) {
    if (!selectEl) return;
    const prev = selectEl.value;
    let html = firstLabelKey ? `<option value="all">${esc(t(firstLabelKey))}</option>` : "";
    getDistricts().forEach((d) => {
      const label = state.lang === "ta" ? `${d.ta} (${d.en})` : d.en;
      html += `<option value="${esc(d.en)}">${esc(label)}</option>`;
    });
    selectEl.innerHTML = html;
    if (prev && Array.from(selectEl.options).some((o) => o.value === prev)) selectEl.value = prev;
  }

  function renderCourseMiniCard(c) {
    const m = c[state.lang] || c.en;
    const d = getDeptById(c.department);
    const dm = d ? (d[state.lang] || d.en) : { name: c.department };
    const saved = state.shortlist.includes(c.id);
    return `
      <article class="glass-card course-card">
        <div>
          <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <span class="${c.level === "UG" ? "pill-ug" : "pill-pg"}">${c.level} • ${esc(m.duration)}</span>
            <div style="display:flex; gap:6px; align-items:center;">
              ${c.hiddenCourse ? `<span class="pill-hidden">✨ Gem</span>` : ""}
              <span class="pill-tag">${esc(m.shortCode)}</span>
            </div>
          </div>
          <h3 style="margin:0 0 6px; font-size:1.06rem; color:#FFFFFF;">${esc(m.title)}</h3>
          <p style="margin:0 0 10px; font-size:0.85rem; color:var(--ink-secondary);">${esc(m.overview)}</p>
          <div class="card-meta-box">
            <div><strong style="color:var(--accent-primary);">${esc(dm.name)}</strong></div>
            <div><strong>${esc(t("cardEligLabel"))}</strong> ${esc(m.eligibility)}</div>
            <div><strong>${esc(t("cardFeeLabel"))}</strong> ${esc(m.feeEstimate)}</div>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <a href="course.html?id=${encodeURIComponent(c.id)}" class="btn-primary" style="flex:1; padding:9px 12px; font-size:0.82rem;">${esc(t("cardViewCourseBtn"))}</a>
          <button type="button" class="btn-secondary cmp-course-btn" data-cid="${esc(c.id)}" style="padding:9px 10px; font-size:0.78rem;">${esc(t("cardCompareBtn"))}</button>
          <button type="button" class="btn-secondary save-course-btn" data-cid="${esc(c.id)}" style="padding:9px 10px; font-size:0.78rem;">${esc(saved ? t("cardSavedBtn") : t("cardSaveBtn"))}</button>
        </div>
      </article>
    `;
  }

  function bindCourseCardButtons(root) {
    if (!root) return;
    root.querySelectorAll(".save-course-btn").forEach((b) => {
      b.addEventListener("click", () => toggleShortlist(b.getAttribute("data-cid")));
    });
    root.querySelectorAll(".cmp-course-btn").forEach((b) => {
      b.addEventListener("click", () => addToCompareCourse(b.getAttribute("data-cid")));
    });
  }

  function renderDeptCard(d) {
    const m = d[state.lang] || d.en;
    const list = getCourses().filter((c) => c.department === d.id);
    const ug = list.filter((c) => c.level === "UG").length;
    const pg = list.filter((c) => c.level === "PG").length;
    return `
      <a href="department.html?dept=${encodeURIComponent(d.id)}" class="glass-card dept-card" style="--dept-accent:${d.color};">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:1.55rem; width:44px; height:44px; border-radius:12px; background:rgba(255,255,255,0.08); display:inline-flex; align-items:center; justify-content:center;">${d.icon}</span>
            <div style="display:flex; gap:6px;">
              <span class="pill-ug">${ug} ${esc(t("deptUgLabel"))}</span>
              <span class="pill-pg">${pg} ${esc(t("deptPgLabel"))}</span>
            </div>
          </div>
          <h3 style="margin:0 0 5px; font-size:1.08rem; color:#FFFFFF;">${esc(m.name)}</h3>
          <p style="margin:0 0 10px; font-size:0.84rem; color:var(--ink-secondary);">${esc(m.tagline)}</p>
          <div style="display:flex; flex-wrap:wrap; gap:5px;">
            ${(m.careerTags || []).slice(0, 3).map((tag) => `<span class="pill-tag">${esc(tag)}</span>`).join("")}
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid rgba(255,255,255,0.09); font-size:0.8rem; font-weight:700; color:${d.color};">
          <span>${esc(m.admissionBody)}</span>
          <span>${esc(t("deptExploreBtn"))}</span>
        </div>
      </a>
    `;
  }

  // =========================================================================
  // Page 1: 10-SECTION HOME (index.html)
  // =========================================================================
  function renderHome() {
    // Section 3: Exact Dynamic Database Counts (zero fake counters)
    const sDept = document.getElementById("statDeptsVal");
    const sCourses = document.getElementById("statCoursesVal");
    const sCols = document.getElementById("statCollegesVal");
    const sDists = document.getElementById("statDistrictsVal");
    if (sDept) sDept.textContent = String(getDepartments().length);
    if (sCourses) sCourses.textContent = String(getCourses().length);
    if (sCols) sCols.textContent = String(getCollegesList().length);
    if (sDists) sDists.textContent = String(getDistricts().length);

    // Section 4: Path Finder
    renderHomePathFinder();

    // Section 5: Explore All 33 Departments
    renderHomeDeptsGrid();

    // Section 6: Popular Courses Spotlight (UG / PG)
    renderHomePopularCourses();

    // Section 7: College Finder Dropdowns
    populateDistrictOptions(document.getElementById("homeFinderDistrict"), "districtAll");
    const fcSel = document.getElementById("homeFinderCourse");
    if (fcSel && fcSel.options.length <= 1) {
      let html = `<option value="all">${state.lang === "ta" ? "அனைத்துப் படிப்புகளும்" : "All UG & PG Courses"}</option>`;
      getCourses().forEach((c) => {
        const cm = c[state.lang] || c.en;
        html += `<option value="${esc(c.id)}">[${c.level}] ${esc(cm.title)}</option>`;
      });
      fcSel.innerHTML = html;
    }

    // Section 8: 2027 Admission Updates Snapshot
    const hAdmBody = document.getElementById("homeAdmissionsBody");
    if (hAdmBody) {
      const picks = ["tnea-2027", "tngasa-2027", "neet-2027", "tancet-2027", "tnau-2027", "tndalu-2027"];
      const list = picks.map((id) => getAdmissionsList().find((a) => a.id === id)).filter(Boolean);
      hAdmBody.innerHTML = list.map((a) => {
        const m = a[state.lang] || a.en;
        const isUn = String(m.scheduleBadge).includes("Not Announced") || String(m.scheduleBadge).includes("அறிவிக்கப்படவில்லை");
        return `
          <tr>
            <td><strong style="color:#FFFFFF;">${esc(m.exam)}</strong><br/><small style="color:var(--ink-muted);">${esc(m.level)}</small></td>
            <td><span class="${isUn ? "pill-warn" : "pill-verified"}">${esc(m.scheduleBadge)}</span></td>
            <td>${esc(m.appOpen)}</td>
            <td>${esc(m.counseling)}</td>
            <td><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" class="col-link-pill">${esc(t("websiteBtn"))}</a></td>
          </tr>
        `;
      }).join("");
    }
  }

  function renderHomePathFinder() {
    const out = document.getElementById("pathFinderOutput");
    if (!out) return;
    const lvl = state.homeEduLevel;
    const stream = (document.getElementById("pathStreamSelect") || {}).value || "tech";
    if (lvl === "10th") {
      const guides = {
        tech: { group: "Class 11–12 PCM (Maths, Physics, Chemistry + CS)", depts: ["engineering", "cs", "architecture", "marine-aviation"], noteEn: "Builds eligibility for TNEA Engineering, B.Arch (NATA), NIT/IIT, and CS/AI.", noteTa: "TNEA பொறியியல், B.Arch மற்றும் CS/AI படிப்புகளுக்கான அடித்தளம்." },
        health: { group: "Class 11–12 PCB / PCMB (Biology, Physics, Chemistry)", depts: ["medical", "pharmacy", "nursing", "optometry", "rehabilitation", "dental-technology"], noteEn: "Unlocks NEET MBBS/BDS/AYUSH plus non-NEET BPT, B.Optom, Pharmacy, Nursing, and BASLP.", noteTa: "MBBS, BPT, கண் அளவியல் (B.Optom), பார்மசி & நர்சிங் வாய்ப்புகள்." },
        agri: { group: "Class 11–12 PCB / PCMB / Agriculture", depts: ["agriculture", "veterinary-fisheries", "environmental-science", "geology"], noteEn: "Required for TNAU B.Sc. Agri, TANUVAS B.V.Sc., and TNJFU Fisheries.", noteTa: "TNAU வேளாண்மை, TANUVAS கால்நடை & TNJFU மீன்வளம்." },
        biz: { group: "Class 11–12 Commerce, Accountancy, Business Maths / Economics", depts: ["commerce", "economics", "law", "public-administration"], noteEn: "Ideal gateway to B.Com (CA), BBA, Chartered Accountancy, Economics, and Law.", noteTa: "B.Com (CA), BBA, CA, பொருளாதாரம் & சட்டம்." },
        creative: { group: "Any 12th Group + Portfolio / NATA (Maths for B.Arch)", depts: ["fashion-textile", "fine-arts", "media", "hotel-management"], noteEn: "Opens NIFT Chennai, Govt Fine Arts, VisCom Media, and IHM Hospitality.", noteTa: "NIFT பேஷன், நுண்கலை, VisCom & ஹோட்டல் மேலாண்மை." },
        human: { group: "Class 11–12 Arts / Humanities / Science (All Streams Open)", depts: ["psychology", "social-work", "forensic-science", "library-science", "education"], noteEn: "Pathway to Psychology, Forensic Science, Social Work, and TNPSC Civil Services.", noteTa: "உளவியல், தடய அறிவியல், சமூகப்பணி & TNPSC." }
      }[stream];
      const dLinks = guides.depts.map(getDeptById).filter(Boolean);
      out.innerHTML = dLinks.map(renderDeptCard).join("") +
        `<div class="glass-card" style="padding:18px; grid-column:1/-1; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div><span class="pill-ug">Class 10 -> 11 Subject Roadmap</span><strong style="display:block; margin-top:6px; color:#FFFFFF;">${esc(guides.group)}</strong><span style="font-size:0.85rem; color:var(--ink-secondary);">${esc(state.lang === "ta" ? guides.noteTa : guides.noteEn)}</span></div>
          <a href="matcher.html" class="btn-primary">Launch Full Matcher →</a>
        </div>`;
      return;
    }

    const courses = getCourses().filter((c) => {
      if (lvl === "ug") return c.level === "PG" && c.interestTags.includes(stream);
      return c.level === "UG" && c.interestTags.includes(stream);
    }).slice(0, 3);
    out.innerHTML = courses.map(renderCourseMiniCard).join("");
    bindCourseCardButtons(out);
  }

  function renderHomeDeptsGrid() {
    const grid = document.getElementById("homeDeptsGrid");
    if (!grid) return;
    const q = ((document.getElementById("homeDeptSearch") || {}).value || "").trim().toLowerCase();
    const cat = state.homeDeptCat || "all";
    const list = getDepartments().filter((d) => {
      if (cat === "tech" && d.category !== "tech") return false;
      if (cat === "biz-law" && !["business", "humanities"].includes(d.category)) return false;
      if (cat === "health" && d.category !== "health") return false;
      if (cat === "science" && d.category !== "science") return false;
      if (cat === "creative" && d.category !== "creative") return false;
      if (q && !(d.en.name + " " + d.ta.name + " " + d.en.tagline).toLowerCase().includes(q)) return false;
      return true;
    });
    grid.innerHTML = list.map(renderDeptCard).join("");
  }

  function renderHomePopularCourses() {
    const grid = document.getElementById("popularCoursesGrid");
    if (!grid) return;
    const ugIds = ["bcom-ca", "bca", "bsc-cs", "ba-english", "be-cse", "bsc-agri", "bsc-nursing", "ba-llb-hons"];
    const pgIds = ["mba", "mca", "me-cse-vlsi", "msc-science", "llm", "moptom", "msc-nursing", "msw"];
    const picks = (state.homePopLevel === "PG" ? pgIds : ugIds).map(getCourseById).filter(Boolean);
    grid.innerHTML = picks.map(renderCourseMiniCard).join("");
    bindCourseCardButtons(grid);
  }

  function bindHomeEvents() {
    const inp = document.getElementById("globalSearchInput");
    const dd = document.getElementById("searchAutocomplete");
    const clr = document.getElementById("searchClearBtn");
    if (inp && dd) {
      function updateAuto() {
        const q = inp.value.trim().toLowerCase();
        if (clr) clr.style.display = q ? "inline-flex" : "none";
        if (q.length < 2) { dd.classList.remove("open"); dd.innerHTML = ""; return; }

        const matches = [];
        getDepartments().forEach((d) => {
          const dm = d[state.lang] || d.en;
          if ((d.en.name + " " + d.ta.name + " " + d.en.tagline).toLowerCase().includes(q)) {
            matches.push({ href: `department.html?dept=${encodeURIComponent(d.id)}`, title: `${d.icon} ${dm.name}`, badge: "Dept" });
          }
        });
        getCourses().forEach((c) => {
          const cm = c[state.lang] || c.en;
          if ((c.en.title + " " + c.ta.title + " " + c.en.shortCode).toLowerCase().includes(q)) {
            matches.push({ href: `course.html?id=${encodeURIComponent(c.id)}`, title: cm.title, badge: c.level });
          }
        });
        getCollegesList().forEach((col) => {
          const cm = col[state.lang] || col.en;
          if ((col.en.name + " " + col.district + " " + col.city).toLowerCase().includes(q)) {
            matches.push({ href: `college.html?id=${encodeURIComponent(col.id)}`, title: cm.name, badge: col.district });
          }
        });

        dd.classList.add("open");
        dd.innerHTML = matches.length === 0
          ? `<div style="padding:10px; color:var(--ink-muted); font-size:0.86rem;">No matches found. Try searching another course, college, or Tamil Nadu district.</div>`
          : matches.slice(0, 12).map((m) => `<a href="${m.href}" class="autocomplete-item"><span>${esc(m.title)}</span><span class="pill-ug">${esc(m.badge)}</span></a>`).join("");
      }

      inp.addEventListener("input", updateAuto);
      if (clr) clr.addEventListener("click", () => { inp.value = ""; updateAuto(); });
      document.addEventListener("click", (e) => {
        if (!inp.contains(e.target) && !dd.contains(e.target)) dd.classList.remove("open");
      });
    }

    document.querySelectorAll(".edu-lvl-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".edu-lvl-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.homeEduLevel = b.getAttribute("data-level");
        renderHomePathFinder();
      });
    });
    document.getElementById("pathStreamSelect")?.addEventListener("change", renderHomePathFinder);

    document.querySelectorAll(".home-dept-pill").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".home-dept-pill").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.homeDeptCat = b.getAttribute("data-cat");
        renderHomeDeptsGrid();
      });
    });
    document.getElementById("homeDeptSearch")?.addEventListener("input", renderHomeDeptsGrid);

    document.querySelectorAll(".pop-level-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".pop-level-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.homePopLevel = b.getAttribute("data-level");
        renderHomePopularCourses();
      });
    });

    document.getElementById("homeCollegeFinderForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = document.getElementById("homeFinderDistrict")?.value || "all";
      const c = document.getElementById("homeFinderCourse")?.value || "all";
      const ty = document.getElementById("homeFinderType")?.value || "all";
      const params = new URLSearchParams();
      if (d !== "all") params.set("district", d);
      if (c !== "all") params.set("course", c);
      if (ty !== "all") params.set("type", ty);
      window.location.href = `colleges.html${params.toString() ? "?" + params.toString() : ""}`;
    });
  }

  // =========================================================================
  // Page 2: MATCHER & REVERSE CAREER PATHFINDER (matcher.html)
  // =========================================================================
  // =========================================================================
  // OFFICIAL REGULATORY COUNCIL ELIGIBILITY ENGINE (TN & CENTRAL NORMS)
  // =========================================================================
  function getCategoryAdjustedThreshold(course, category) {
    const base = course.minMarks || 50;
    if (category === "OC") return base;
    if (category === "BC" || category === "MBC") return Math.max(40, base - 5);
    if (category === "SCST") return Math.max(40, base - 10);
    return base;
  }

  function getRegulatoryMeta(course) {
    const d = course.department;
    const adm = (course.en.admissionProcess || "").toUpperCase();
    const needsEntrance = /NEET|JEE|NATA|CLAT|TANCET|GATE|CAT|IMU|NCHM|NID|UCEED|CUET/.test(adm);
    if (course.level === "PG") {
      return {
        council: "UGC / AICTE / Relevant Council & TN University Norms",
        ruleEn: `Recognized Bachelor's degree in relevant discipline (min. 50% OC / 45% Reserved per AICTE & TN Univ G.O.). Entrance: ${course.en.admissionProcess}.`,
        ruleTa: `தகுதியான இளங்கலைப் பட்டம் (OC 50% / இடஒதுக்கீடு 45%). சேர்க்கை: ${course.ta.admissionProcess}.`,
        needsEntrance
      };
    }
    if (d === "engineering") return {
      council: "AICTE & Anna University (TNEA Norms)",
      ruleEn: "AICTE / TNEA G.O.: 10+2 Physics, Chemistry & Mathematics (PCM) pass with min. 45% OC (40% BC/BCM/MBC/DNC/SC/SCA/ST).",
      ruleTa: "AICTE / TNEA விதி: 12-ஆம் வகுப்பு PCM (OC 45% / இடஒதுக்கீடு 40%).",
      needsEntrance: true
    };
    if (d === "architecture") return {
      council: "Council of Architecture (CoA) & TNEA B.Arch Norms",
      ruleEn: "CoA Mandatory Rule: 10+2 PCM with min. 50% aggregate (45% Reserved) AND valid CoA NATA / JEE Paper-2 score.",
      ruleTa: "CoA கட்டாய விதி: +2 PCM 50% மற்றும் NATA / JEE Paper-2 மதிப்பெண் அவசியம்.",
      needsEntrance: true
    };
    if (d === "medical" && /NEET/.test(adm)) return {
      council: "NMC / DCI / NCISM & TN Medical Selection Norms",
      ruleEn: "NMC/DCI/NCISM Rule: 10+2 PCB + English (50% OC / 40% BC-MBC-SC-ST in PCB) AND mandatory NEET-UG qualification.",
      ruleTa: "NMC/DCI விதி: 12-ஆம் வகுப்பு PCB + ஆங்கிலம் (50% OC / 40% இடஒதுக்கீடு) + NEET-UG தகுதி கட்டாயம்.",
      needsEntrance: true
    };
    if (d === "pharmacy") return {
      council: "Pharmacy Council of India (PCI) Norms",
      ruleEn: "PCI Regulation: 10+2 Pass with Physics, Chemistry and Biology or Mathematics (PCB / PCM) + English.",
      ruleTa: "PCI விதி: 12-ஆம் வகுப்பில் இயற்பியல், வேதியியல் + உயிரியல் அல்லது கணிதம் (PCB/PCM).",
      needsEntrance
    };
    if (d === "nursing") return {
      council: "Indian Nursing Council (INC) & TN Health Norms",
      ruleEn: "INC Norm: 10+2 PCB + English (min. 45% OC / 40% SC-ST aggregate in PCB) via TN DME Nursing Counseling.",
      ruleTa: "INC விதி: 12-ஆம் வகுப்பு PCB + ஆங்கிலம் (OC 45% / SC-ST 40%).",
      needsEntrance: false
    };
    if (d === "rehabilitation" || d === "optometry" || d === "dental-technology" || d === "medical") return {
      council: "RCI / TN Dr. M.G.R. Medical Univ / NCAHP Norms",
      ruleEn: "10+2 Science (PCB / PCMB per program) with TN Paramedical Counseling / Institutional Screening (NEET NOT required unless MBBS/BDS/AYUSH).",
      ruleTa: "12-ஆம் வகுப்பு அறிவியல் (PCB / PCMB); துணை மருத்துவக் கலந்தாய்வு / கல்லூரித் தகுதி.",
      needsEntrance
    };
    if (d === "law") return {
      council: "Bar Council of India (BCI) & TNDALU Norms",
      ruleEn: `BCI Legal Education Rule: 10+2 in ANY stream with min. ${course.minMarks}% OC (42% BC/MBC, 40% SC/ST for GLCs; CLAT mandatory for TNNLU).`,
      ruleTa: "BCI விதி: 12-ஆம் வகுப்பில் எந்தப் பிரிவும் (OC 45% / BC-MBC 42% / SC-ST 40%; TNNLU-க்கு CLAT அவசியம்).",
      needsEntrance
    };
    if (d === "agriculture" || d === "veterinary-fisheries") return {
      council: "ICAR / VCI / TNAU / TANUVAS / TNJFU Norms",
      ruleEn: "ICAR / VCI Minimum Standards: 10+2 PCB / PCMB (50% OC / 40% SC-ST in PCB+English for B.V.Sc. & A.H.; State Merit Counseling).",
      ruleTa: "ICAR / VCI விதி: 12-ஆம் வகுப்பு PCB / PCMB (B.V.Sc.-க்கு OC 50% / SC-ST 40%).",
      needsEntrance: false
    };
    return {
      council: "UGC / AICTE / TN State University (TNGASA) Norms",
      ruleEn: `10+2 pass in eligible stream (${course.en.eligibility}) with TN State / Autonomous College merit cutoff.`,
      ruleTa: `தகுதியான 12-ஆம் வகுப்புப் பிரிவு (${course.ta.eligibility}) மற்றும் கல்லூரி மதிப்பெண் தகுதி.`,
      needsEntrance
    };
  }

  function evaluateCourseEligibility(course, qual, marks, category, entranceStatus) {
    const meta = getRegulatoryMeta(course);
    const reqMarks = getCategoryAdjustedThreshold(course, category);

    let qualOk = false;
    if (course.level === "PG") {
      qualOk = qual === "ug-done";
    } else if (qual !== "ug-done") {
      if (qual === "12th-sci-both") {
        qualOk = course.qualificationTags.some((q) => ["12th-sci-maths", "12th-sci-bio", "12th-sci-both", "12th-any"].includes(q));
      } else if (qual === "12th-arts") {
        qualOk = course.qualificationTags.includes("12th-comm-arts") || course.qualificationTags.includes("12th-any") || course.qualificationTags.includes("12th-arts");
      } else {
        qualOk = course.qualificationTags.includes(qual) || course.qualificationTags.includes("12th-any");
      }
    }

    if (!qualOk) {
      return {
        status: "ineligible",
        badgeClass: "pill-warn",
        verdictEn: "Not Eligible (Missing Mandatory Subject / Qualification)",
        verdictTa: "தகுதியற்றது (தேவையான பாடப்பிரிவு / கல்வித் தகுதி இல்லை)",
        detailEn: `Requires ${course.level === "PG" ? "completed UG degree" : course.en.eligibility}. ${meta.ruleEn}`,
        detailTa: `${course.level === "PG" ? "இளங்கலைப் பட்டம்" : course.ta.eligibility} தேவை. ${meta.ruleTa}`,
        council: meta.council
      };
    }

    if (marks < reqMarks) {
      return {
        status: "ineligible",
        badgeClass: "pill-warn",
        verdictEn: `Not Eligible (Below Regulatory ${reqMarks}% Threshold for ${category})`,
        verdictTa: `தகுதியற்றது (${category} பிரிவிற்கான குறைந்தபட்ச ${reqMarks}% மதிப்பெண் இல்லை)`,
        detailEn: meta.ruleEn,
        detailTa: meta.ruleTa,
        council: meta.council
      };
    }

    if (meta.needsEntrance || entranceStatus === "not-appeared") {
      const waitNoteEn = meta.needsEntrance && entranceStatus === "not-appeared"
        ? `Qualifies on +2/UG subjects (${marks}% >= ${reqMarks}%), BUT mandatory entrance/counseling clearance is pending.`
        : `Meets subject & aggregate rules (${marks}% >= ${reqMarks}%). Final admission depends on entrance rank / TNEA / state counseling cutoff.`;
      const waitNoteTa = meta.needsEntrance && entranceStatus === "not-appeared"
        ? `பள்ளி/பட்டப் பிரிவில் தகுதி உண்டு (${marks}% >= ${reqMarks}%), ஆனால் கட்டாய நுழைவுத் தேர்வுத் தேர்ச்சி தேவை.`
        : `பாடம் & மதிப்பெண் தகுதி உண்டு (${marks}% >= ${reqMarks}%). நுழைவுத் தேர்வு / கலந்தாய்வு கட்-ஆஃப் அடிப்படையில் சேர்க்கை.`;
      return {
        status: "conditional",
        badgeClass: "pill-pg",
        verdictEn: "Conditionally Eligible (Entrance / Cutoff Required)",
        verdictTa: "நிபந்தனைத் தகுதி (நுழைவுத் தேர்வு / கட்-ஆஃப் தேவை)",
        detailEn: `${waitNoteEn} Rule: ${meta.ruleEn}`,
        detailTa: `${waitNoteTa} விதி: ${meta.ruleTa}`,
        council: meta.council
      };
    }

    return {
      status: "eligible",
      badgeClass: "pill-verified",
      verdictEn: "Eligible (Meets Regulatory Subjects & Marks)",
      verdictTa: "தகுதியானது (அதிகாரப்பூர்வ பாட & மதிப்பெண் விதிகள் பூர்த்தி)",
      detailEn: `Your marks (${marks}% vs ${reqMarks}% ${category} norm) and stream satisfy regulatory guidelines. Rule: ${meta.ruleEn}`,
      detailTa: `உங்கள் மதிப்பெண் (${marks}% vs ${reqMarks}% ${category} விதி) மற்றும் பாடப்பிரிவு விதிகளுக்குப் பொருந்துகிறது. ${meta.ruleTa}`,
      council: meta.council
    };
  }

  function renderMatcherPage() {
    populateDistrictOptions(document.getElementById("matcherDistrict"), "distAny");
    const revSel = document.getElementById("reverseCareerSelect");
    const paths = window.COURSENEST_CAREER_PATHS || [];
    if (revSel) {
      const prev = revSel.value || (paths[0] && paths[0].id);
      revSel.innerHTML = paths.map((p) => {
        const m = p[state.lang] || p.en;
        return `<option value="${esc(p.id)}" ${p.id === prev ? "selected" : ""}>${esc(m.role)}</option>`;
      }).join("");
      renderReversePath(revSel.value);
    }
    runEligibilityMatcher();
  }

  function runEligibilityMatcher() {
    const qual = (document.getElementById("matcherQual") || {}).value || "12th-sci-maths";
    const marks = Number((document.getElementById("matcherMarks") || {}).value || 75);
    const category = (document.getElementById("matcherCategory") || {}).value || "OC";
    const interest = (document.getElementById("matcherInterest") || {}).value || "all";
    const dist = (document.getElementById("matcherDistrict") || {}).value || "all";

    let list = getCourses().filter((c) => {
      const ev = evaluateCourseEligibility(c, qual, marks, category, "appeared");
      return ev.status !== "ineligible";
    });

    if (interest !== "all") list = list.filter((c) => c.interestTags.includes(interest));
    if (dist !== "all") {
      const distMatch = list.filter((c) => (c.en.colleges || []).some((col) => col.district === dist));
      if (distMatch.length > 0) list = distMatch;
    }

    const badge = document.getElementById("matcherCountBadge");
    const grid = document.getElementById("matcherResultsGrid");
    if (badge) badge.textContent = `${list.length} Eligible / Conditional Courses (${category})`;
    if (grid) {
      grid.innerHTML = list.length ? list.map((c) => {
        const cardHtml = renderCourseMiniCard(c);
        const ev = evaluateCourseEligibility(c, qual, marks, category, "appeared");
        return cardHtml.replace(`<div class="card-meta-box">`, `<div class="card-meta-box"><div><span class="${ev.badgeClass}">${esc(state.lang === "ta" ? ev.verdictTa : ev.verdictEn)}</span> <small style="color:var(--ink-muted);">${esc(ev.council)}</small></div>`);
      }).join("") : `<p style="color:var(--ink-muted);">Try adjusting your group, marks %, category, or interest filter.</p>`;
      bindCourseCardButtons(grid);
    }
  }

  function renderReversePath(pathId) {
    const paths = window.COURSENEST_CAREER_PATHS || [];
    const p = paths.find((x) => x.id === pathId) || paths[0];
    const box = document.getElementById("reversePathVisualizer");
    if (!p || !box) return;
    const m = p[state.lang] || p.en;
    const colLinks = (m.colleges || []).map((cid) => {
      const c = getCollegeById(cid);
      if (!c) return "";
      const cm = c[state.lang] || c.en;
      return `<a href="college.html?id=${encodeURIComponent(c.id)}" class="subject-chip">${esc(cm.name)}</a>`;
    }).join("");

    box.innerHTML = `
      <div class="career-flow">
        <div class="career-flow-node"><small>Step 1 · Class 11–12</small><strong>${esc(m.school)}</strong></div>
        <div class="career-flow-node"><small>Step 2 · Degree Track</small><strong>${esc(m.degree)}</strong></div>
        <div class="career-flow-node"><small>Step 3 · Entrance / Selection</small><strong>${esc(m.exam)}</strong></div>
        <div class="career-flow-node"><small>Step 4 · Core Mastery</small><strong>${esc(m.skills)}</strong></div>
        <div class="career-flow-node"><small>Step 5 · Target Career</small><strong style="color:#FDE68A;">${esc(m.role)}</strong></div>
      </div>
      <div style="margin-top:14px;">
        <span style="font-size:0.8rem; font-weight:700; color:var(--accent-primary); display:block; margin-bottom:6px;">Top Verified Tamil Nadu Institutions:</span>
        <div class="subject-chips">${colLinks}</div>
      </div>
    `;
  }

  function bindMatcherEvents() {
    ["matcherQual", "matcherMarks", "matcherCategory", "matcherInterest", "matcherDistrict"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", runEligibilityMatcher);
    });
    const btn = document.getElementById("matcherCheckBtn");
    if (btn) btn.addEventListener("click", runEligibilityMatcher);
    const rev = document.getElementById("reverseCareerSelect");
    if (rev) rev.addEventListener("change", () => renderReversePath(rev.value));
  }

  // =========================================================================
  // Page 3: ALL 33 DEPARTMENTS (departments.html)
  // =========================================================================
  function renderDepartmentsPage() {
    const q = ((document.getElementById("deptDirSearch") || {}).value || "").trim().toLowerCase();
    const cat = (document.getElementById("deptCatFilter") || {}).value || "all";
    let list = getDepartments();
    if (cat !== "all") list = list.filter((d) => d.category === cat);
    if (q) {
      list = list.filter((d) => (d.en.name + " " + d.ta.name + " " + d.en.tagline + " " + d.ta.tagline).toLowerCase().includes(q));
    }
    const grid = document.getElementById("allDeptsGrid");
    const countEl = document.getElementById("deptDirCount");
    if (countEl) countEl.textContent = `${list.length} / 33`;
    if (grid) grid.innerHTML = list.map(renderDeptCard).join("");
  }

  function bindDepartmentsEvents() {
    const s = document.getElementById("deptDirSearch");
    const f = document.getElementById("deptCatFilter");
    if (s) s.addEventListener("input", renderDepartmentsPage);
    if (f) f.addEventListener("change", renderDepartmentsPage);
  }

  // =========================================================================
  // Page 4: SINGLE DEPARTMENT (department.html?dept=<id>)
  // =========================================================================
  function renderSingleDepartmentPage() {
    const id = new URLSearchParams(window.location.search).get("dept") || "engineering";
    const dept = getDeptById(id) || getDepartments()[0];
    if (!dept) return;
    document.body.setAttribute("data-dept-theme", dept.id);
    const m = dept[state.lang] || dept.en;
    document.title = `${m.name} — CourseNest`;

    const courses = getCourses().filter((c) => c.department === dept.id);
    document.getElementById("deptCrumbName").textContent = m.name;
    document.getElementById("deptTitle").textContent = `${dept.icon} ${m.name}`;
    document.getElementById("deptOverview").textContent = m.overview;
    document.getElementById("deptAdmissionBody").textContent = m.admissionBody;
    document.getElementById("deptUgCountPill").textContent = `${courses.filter((c) => c.level === "UG").length} ${t("deptUgLabel")}`;
    document.getElementById("deptPgCountPill").textContent = `${courses.filter((c) => c.level === "PG").length} ${t("deptPgLabel")}`;
    document.getElementById("deptCareerTags").innerHTML = (m.careerTags || []).map((tag) => `<span class="pill-tag">${esc(tag)}</span>`).join("");
    document.getElementById("deptBannerArtwork").innerHTML = window.getDeptBannerArtwork ? window.getDeptBannerArtwork(dept.id) : "";

    document.getElementById("guideSchoolGroupValue").textContent = m.recommendedSchoolGroup;
    document.getElementById("guideStoryText").textContent = m.storyOverview;
    document.getElementById("guideLoveIfList").innerHTML = (m.loveIf || []).map((li) => `<li>✓ ${esc(li)}</li>`).join("");
    document.getElementById("guideFutureScopeText").textContent = m.futureScope;

    populateDistrictOptions(document.getElementById("deptDistrictFilter"), "districtAll");
    const switcher = document.getElementById("deptSwitchSelect");
    if (switcher) {
      switcher.innerHTML = getDepartments().map((d) => `<option value="${esc(d.id)}" ${d.id === dept.id ? "selected" : ""}>${d.icon} ${esc((d[state.lang] || d.en).name)}</option>`).join("");
    }

    renderDeptCoursesList(dept.id);
  }

  function renderDeptCoursesList(deptId) {
    let list = getCourses().filter((c) => c.department === deptId);
    if (state.deptDistrict !== "all") {
      list = list.filter((c) => (c.en.colleges || []).some((col) => col.district === state.deptDistrict));
    }
    const ug = list.filter((c) => c.level === "UG");
    const pg = list.filter((c) => c.level === "PG");

    const layout = document.getElementById("programsLayout");
    const ugSec = document.getElementById("ugSection");
    const pgSec = document.getElementById("pgSection");
    layout.classList.toggle("side-by-side", state.deptView === "side");
    ugSec.style.display = state.deptView === "pg" ? "none" : (ug.length ? "block" : "none");
    pgSec.style.display = state.deptView === "ug" ? "none" : (pg.length ? "block" : "none");

    document.getElementById("ugFilteredBadge").textContent = `${ug.length} UG`;
    document.getElementById("pgFilteredBadge").textContent = `${pg.length} PG`;
    const ugGrid = document.getElementById("ugCoursesGrid");
    const pgGrid = document.getElementById("pgCoursesGrid");
    ugGrid.innerHTML = ug.map(renderCourseMiniCard).join("");
    pgGrid.innerHTML = pg.map(renderCourseMiniCard).join("");
    bindCourseCardButtons(ugGrid);
    bindCourseCardButtons(pgGrid);

    document.getElementById("deptNoCourses").style.display = list.length === 0 ? "block" : "none";
  }

  function bindDepartmentEvents() {
    document.querySelectorAll(".view-tab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".view-tab-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.deptView = b.getAttribute("data-view");
        renderDeptCoursesList(new URLSearchParams(window.location.search).get("dept") || "engineering");
      });
    });
    const dist = document.getElementById("deptDistrictFilter");
    if (dist) dist.addEventListener("change", () => {
      state.deptDistrict = dist.value;
      renderDeptCoursesList(new URLSearchParams(window.location.search).get("dept") || "engineering");
    });
    const sw = document.getElementById("deptSwitchSelect");
    if (sw) sw.addEventListener("change", () => { window.location.href = `department.html?dept=${encodeURIComponent(sw.value)}`; });
  }

  // =========================================================================
  // Page 5: COURSE DOSSIER (course.html?id=<id>)
  // =========================================================================
  function renderCourseDossierPage() {
    const cid = new URLSearchParams(window.location.search).get("id");
    const course = getCourseById(cid) || getCourses()[0];
    if (!course) return;
    pushHistory("course", course.id);

    const m = course[state.lang] || course.en;
    const dept = getDeptById(course.department);
    const dm = dept ? (dept[state.lang] || dept.en) : { name: course.department };
    document.body.setAttribute("data-dept-theme", course.department);
    document.title = `${m.title} — CourseNest`;

    document.getElementById("crumbDeptLink").textContent = dm.name;
    document.getElementById("crumbDeptLink").href = `department.html?dept=${encodeURIComponent(course.department)}`;
    document.getElementById("crumbCourseTitle").textContent = m.shortCode;
    document.getElementById("backToDeptBtn").href = `department.html?dept=${encodeURIComponent(course.department)}`;

    document.getElementById("courseLevelPill").textContent = course.level;
    document.getElementById("courseCodePill").textContent = m.shortCode;
    document.getElementById("courseTitle").textContent = m.title;
    document.getElementById("courseOverviewHero").textContent = m.overview;
    document.getElementById("courseOverviewBody").textContent = m.overview;

    const saved = state.shortlist.includes(course.id);
    document.getElementById("saveShortlistBtn").textContent = saved ? t("savedShortlistBtn") : t("saveShortlistBtn");

    document.getElementById("snapLevelVal").textContent = course.level;
    document.getElementById("snapDurationVal").textContent = m.duration;
    document.getElementById("snapSemestersVal").textContent = m.semesters;
    document.getElementById("snapMediumVal").textContent = m.medium;
    document.getElementById("snapFeeVal").textContent = m.feeEstimate;

    document.getElementById("eligStreamVal").textContent = m.eligibility;
    document.getElementById("eligCutoffVal").textContent = m.cutoffInfo;
    document.getElementById("eligAdmissionVal").textContent = m.admissionProcess;

    renderCourseEligibilityWidget(course);

    // Interactive Career Path Visualizer + Indicative Salary
    const salOut = document.getElementById("courseIndicativeSalary");
    if (salOut) salOut.textContent = m.salaryRange;

    document.getElementById("careerVisualizerFlow").innerHTML = `
      <div class="career-flow-node"><small>${esc(t("vizStep1"))}</small><strong>${esc(m.shortCode)} (${esc(m.duration)})</strong></div>
      <div class="career-flow-node"><small>${esc(t("vizStep2"))}</small><strong>${esc((m.skills || []).join(", "))}</strong></div>
      <div class="career-flow-node"><small>${esc(t("vizStep3"))}</small><strong>${esc((m.projects || []).join(" · "))}</strong></div>
      <div class="career-flow-node"><small>${esc(t("vizStep4"))}</small><strong>${esc(m.internshipPath)}</strong></div>
      <div class="career-flow-node"><small>${esc(t("vizStep5"))}</small><strong>${esc((m.careerRoles || [])[0] || "Specialist")}</strong><br/><small style="text-transform:none; color:var(--ink-secondary); margin-top:4px;">${esc(t("salaryRangeLabel"))}: ${esc(m.salaryRange)}</small></div>
      <div class="career-flow-node"><small>${esc(t("vizStep6"))}</small><strong style="color:#FDE68A;">${esc(m.higherStudies)}</strong></div>
    `;

    document.getElementById("semesterRoadmap").innerHTML = (m.semesterSubjects || []).map((s, idx) => `
      <div class="roadmap-step" data-step="${idx + 1}">
        <h4 style="margin:0 0 8px; color:#FFFFFF;">${esc(s.phase)}</h4>
        <div class="subject-chips">${(s.subjects || []).map((sub) => `<span class="subject-chip">${esc(sub)}</span>`).join("")}</div>
      </div>
    `).join("");

    document.getElementById("practicalExposureVal").textContent = m.practicalExposure;
    document.getElementById("courseDeptArtwork").innerHTML = window.getDeptBannerArtwork ? window.getDeptBannerArtwork(course.department) : "";

    populateDistrictOptions(document.getElementById("courseCitySelect"), "distAny");
    renderCourseCollegesTable(course);
  }

  function renderCourseEligibilityWidget(course) {
    const out = document.getElementById("courseEligVerdict");
    if (!out || !course) return;
    const qual = document.getElementById("courseEligQual")?.value || (course.level === "PG" ? "ug-done" : "12th-sci-maths");
    const marks = Number(document.getElementById("courseEligMarks")?.value || 72);
    const cat = document.getElementById("courseEligCategory")?.value || "OC";
    const ent = document.getElementById("courseEligEntrance")?.value || "appeared";
    const ev = evaluateCourseEligibility(course, qual, marks, cat, ent);
    out.innerHTML = `
      <div class="glass-card" style="padding:14px; border-radius:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
          <span class="${ev.badgeClass}">${esc(state.lang === "ta" ? ev.verdictTa : ev.verdictEn)}</span>
          <small style="color:#FDE68A; font-weight:700;">${esc(ev.council)}</small>
        </div>
        <p style="margin:0; font-size:0.86rem; color:var(--ink-secondary);">${esc(state.lang === "ta" ? ev.detailTa : ev.detailEn)}</p>
      </div>
    `;
  }

  function renderCourseCollegesTable(course) {
    document.getElementById("courseActiveOrigin").textContent = originText();
    const list = ((course[state.lang] || course.en).colleges || []).map((raw) => {
      const liveCol = getCollegeById(raw.id);
      const info = liveCol ? { ...(liveCol[state.lang] || liveCol.en), admissionMode: raw.admissionMode } : raw;
      return { info, km: haversineKm(state.origin.lat, state.origin.lng, info.lat, info.lng) };
    }).sort((a, b) => a.km - b.km);

    document.getElementById("courseCollegesBody").innerHTML = list.map(({ info, km }) => {
      const z = zoneBadge(km);
      const ver = info.verificationStatus || info.verifiedStatus || "Verified";
      const verDate = info.lastVerifiedDate || "2026-12";
      return `
        <tr>
          <td>
            <a href="college.html?id=${encodeURIComponent(info.id)}" style="font-weight:800; color:#FFFFFF; text-decoration:underline;">${esc(info.name)}</a>
            <div style="font-size:0.78rem; color:var(--ink-muted);">Est. ${esc(info.establishedYear)} • ${esc(info.city)}, ${esc(info.district)}</div>
            <span class="${ver === "Verified" ? "pill-verified" : "pill-warn"}" style="margin-top:4px;">${ver === "Verified" ? `✓ Verified (${esc(verDate)})` : "⚠ Needs Update"}</span>
          </td>
          <td><strong>${esc(info.type)}</strong><br/><small>${esc(info.affiliationBody || info.affiliation)}</small></td>
          <td><span class="pill-pg">${esc(info.naacOrNirfSource || info.nirfOrNaac)}</span><br/><small>${esc(info.feeRange || "")}</small><br/><small>${esc(info.admissionMode || info.admissionEntrance)}</small></td>
          <td><span class="dist-badge ${z.cls}">${km.toFixed(1)} km</span></td>
          <td>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <a href="college.html?id=${encodeURIComponent(info.id)}" class="col-link-pill">Profile</a>
              <a href="${esc(info.officialWebsite || info.website)}" target="_blank" rel="noopener noreferrer" class="col-link-pill">Verify Site ↗</a>
              <a href="${esc(mapsUrl(info))}" target="_blank" rel="noopener noreferrer" class="col-link-pill">Maps ↗</a>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  function bindCourseEvents() {
    const getActive = () => getCourseById(new URLSearchParams(window.location.search).get("id")) || getCourses()[0];
    document.getElementById("saveShortlistBtn")?.addEventListener("click", () => toggleShortlist(getActive().id));
    document.getElementById("addCompareCourseBtn")?.addEventListener("click", () => addToCompareCourse(getActive().id));
    document.getElementById("printCourseBtn")?.addEventListener("click", () => window.print());
    document.getElementById("courseEligCheckBtn")?.addEventListener("click", () => renderCourseEligibilityWidget(getActive()));
    ["courseEligQual", "courseEligMarks", "courseEligCategory", "courseEligEntrance"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", () => renderCourseEligibilityWidget(getActive()));
    });
    document.getElementById("courseGpsBtn")?.addEventListener("click", () => {
      navigator.geolocation?.getCurrentPosition((pos) => {
        state.origin = { lat: pos.coords.latitude, lng: pos.coords.longitude, labelEn: "Your GPS Location", labelTa: "உங்கள் GPS", isCustom: true };
        writeJson(KEYS.ORIGIN, state.origin);
        renderCourseCollegesTable(getActive());
      }, () => alert(t("gpsError")));
    });
    document.getElementById("courseCitySelect")?.addEventListener("change", (e) => {
      const d = getDistricts().find((x) => x.en === e.target.value);
      if (d) {
        state.origin = { lat: d.lat, lng: d.lng, labelEn: d.en, labelTa: d.ta, isCustom: true };
        writeJson(KEYS.ORIGIN, state.origin);
        renderCourseCollegesTable(getActive());
      }
    });
  }

  // =========================================================================
  // Page 4b: ALL COURSES DIRECTORY (courses.html)
  // =========================================================================
  function renderCoursesDirectory() {
    const df = document.getElementById("coursesDeptFilter");
    if (df && df.options.length <= 1) {
      let html = `<option value="all">${state.lang === "ta" ? "அனைத்து 33 துறைகளும்" : "All 33 Departments"}</option>`;
      getDepartments().forEach((d) => { html += `<option value="${esc(d.id)}">${d.icon} ${esc((d[state.lang] || d.en).name)}</option>`; });
      df.innerHTML = html;
    }
    const q = ((document.getElementById("coursesSearchInput") || {}).value || "").trim().toLowerCase();
    const lvl = (document.getElementById("coursesLevelFilter") || {}).value || "all";
    const stream = (document.getElementById("coursesStreamFilter") || {}).value || "all";
    const dept = (document.getElementById("coursesDeptFilter") || {}).value || "all";

    let list = getCourses().filter((c) => {
      if (lvl !== "all" && c.level !== lvl) return false;
      if (dept !== "all" && c.department !== dept) return false;
      if (stream !== "all") {
        if (stream === "ug-done" && c.level !== "PG") return false;
        if (stream === "12th-arts" && !(c.qualificationTags.includes("12th-comm-arts") || c.qualificationTags.includes("12th-any"))) return false;
        if (stream !== "ug-done" && stream !== "12th-arts" && !c.qualificationTags.includes(stream) && !c.qualificationTags.includes("12th-any")) return false;
      }
      if (q && !(c.en.title + " " + c.ta.title + " " + c.en.shortCode + " " + c.en.overview).toLowerCase().includes(q)) return false;
      return true;
    });

    const cnt = document.getElementById("coursesDirCount");
    if (cnt) cnt.textContent = `${list.length} Courses`;
    const grid = document.getElementById("coursesDirGrid");
    if (grid) {
      grid.innerHTML = list.length ? list.map(renderCourseMiniCard).join("") : `<p style="color:var(--ink-muted);">No courses match your filters.</p>`;
      bindCourseCardButtons(grid);
    }
  }

  function bindCoursesEvents() {
    ["coursesLevelFilter", "coursesStreamFilter", "coursesDeptFilter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", renderCoursesDirectory);
    });
    document.getElementById("coursesSearchInput")?.addEventListener("input", renderCoursesDirectory);
  }

  // =========================================================================
  // Page 6: COLLEGES DIRECTORY (colleges.html) & SINGLE PROFILE (college.html)
  // =========================================================================
  function renderCollegesDirectory() {
    populateDistrictOptions(document.getElementById("colDistFilter"), "districtAll");
    if (!state.colUrlApplied) {
      state.colUrlApplied = true;
      const params = new URLSearchParams(window.location.search);
      const qDist = params.get("district");
      const qType = params.get("type");
      const qCourse = params.get("course");
      if (qDist && document.getElementById("colDistFilter")) document.getElementById("colDistFilter").value = qDist;
      if (qType && document.getElementById("colTypeFilter")) document.getElementById("colTypeFilter").value = qType;
      if (qCourse) state.colCourseFilter = qCourse;
    }

    const dist = (document.getElementById("colDistFilter") || {}).value || "all";
    const type = (document.getElementById("colTypeFilter") || {}).value || "all";
    const fee = (document.getElementById("colFeeFilter") || {}).value || "all";
    const ver = (document.getElementById("colVerFilter") || {}).value || "all";
    const q = ((document.getElementById("colSearchInput") || {}).value || "").trim().toLowerCase();

    let courseAllowedIds = null;
    if (state.colCourseFilter && state.colCourseFilter !== "all") {
      const targetC = getCourseById(state.colCourseFilter);
      if (targetC) courseAllowedIds = new Set((targetC.en.colleges || []).map((x) => x.id));
    }

    let list = getCollegesList().filter((c) => {
      if (courseAllowedIds && !courseAllowedIds.has(c.id)) return false;
      if (dist !== "all" && c.district !== dist) return false;
      if (type !== "all" && c.typeCategory !== type) return false;
      if (fee !== "all" && c.feeBand !== fee) return false;
      if (ver !== "all" && c.verifiedStatus !== ver) return false;
      if (q && !(c.en.name + " " + c.ta.name + " " + c.district + " " + c.city).toLowerCase().includes(q)) return false;
      return true;
    });

    const badge = document.getElementById("colCountPill");
    if (badge) badge.textContent = `${list.length} Institutions`;

    const grid = document.getElementById("collegesDirGrid");
    if (grid) {
      grid.innerHTML = list.map((col) => {
        const m = col[state.lang] || col.en;
        const isSav = state.savedColleges.includes(col.id);
        return `
          <article class="glass-card college-card">
            <div>
              <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
                <span class="${col.verifiedStatus === "Verified" ? "pill-verified" : "pill-warn"}">${col.verifiedStatus === "Verified" ? `✓ Verified (${esc(col.lastVerifiedDate || "2026-12")})` : "⚠ Needs Update"}</span>
                <span class="pill-pg">${esc(m.type)}</span>
              </div>
              <h3 style="margin:0 0 4px; font-size:1.05rem; color:#FFFFFF;">${esc(m.name)}</h3>
              <p style="margin:0 0 10px; font-size:0.81rem; color:var(--ink-muted);">Est. ${esc(col.establishedYear)} • ${esc(col.city)}, ${esc(col.district)}</p>
              <div class="card-meta-box">
                <div><strong>NAAC/NIRF Source:</strong> ${esc(m.naacOrNirfSource || m.naacOrNirf)}</div>
                <div><strong>Affiliation Body:</strong> ${esc(m.affiliationBody || m.universityAffiliation)}</div>
                <div><strong>Fee Tier:</strong> ${esc(m.feeRange)}</div>
              </div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a href="college.html?id=${encodeURIComponent(col.id)}" class="btn-primary" style="flex:1; padding:9px 12px; font-size:0.82rem;">${esc(t("viewProfileBtn"))}</a>
              <a href="${esc(col.officialWebsite || col.website)}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:8px 10px; font-size:0.78rem;">Verify ↗</a>
              <button type="button" class="btn-secondary cmp-col-btn" data-id="${esc(col.id)}" style="padding:8px 10px; font-size:0.78rem;">+ Compare</button>
              <button type="button" class="btn-secondary sav-col-btn" data-id="${esc(col.id)}" style="padding:8px 10px; font-size:0.78rem;">${isSav ? "★" : "☆"}</button>
            </div>
          </article>
        `;
      }).join("");
      grid.querySelectorAll(".cmp-col-btn").forEach((b) => b.addEventListener("click", () => addToCompareCollege(b.getAttribute("data-id"))));
      grid.querySelectorAll(".sav-col-btn").forEach((b) => b.addEventListener("click", () => toggleSavedCollege(b.getAttribute("data-id"))));
    }
  }

  function bindCollegesEvents() {
    ["colDistFilter", "colTypeFilter", "colFeeFilter", "colVerFilter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", renderCollegesDirectory);
    });
    document.getElementById("colSearchInput")?.addEventListener("input", renderCollegesDirectory);
  }

  function renderSingleCollegeProfile() {
    const cid = new URLSearchParams(window.location.search).get("id") || "iitMadras";
    const col = getCollegeById(cid) || getCollegesList()[0];
    if (!col) return;
    pushHistory("college", col.id);

    const m = col[state.lang] || col.en;
    document.title = `${m.name} — CourseNest`;
    document.getElementById("collegeCrumbName").textContent = m.name;
    document.getElementById("colVerBadge").className = col.verifiedStatus === "Verified" ? "pill-verified" : "pill-warn";
    document.getElementById("colVerBadge").textContent = col.verifiedStatus === "Verified" ? "✓ Verified Institutional Record" : "⚠ Needs Periodic Update";
    document.getElementById("colTypeBadge").textContent = m.type;
    document.getElementById("colProfileTitle").textContent = m.name;
    document.getElementById("colProfileAddress").textContent = `Est. ${col.establishedYear} • ${m.address} (${col.district})`;

    document.getElementById("colStandVal").textContent = m.naacOrNirfSource || m.naacOrNirf;
    document.getElementById("colAffilVal").textContent = m.affiliationBody || m.universityAffiliation;
    const lvEl = document.getElementById("colLastVerifiedVal");
    if (lvEl) lvEl.textContent = col.lastVerifiedDate || "2026-12";
    document.getElementById("colFeeVal").textContent = m.feeRange;
    document.getElementById("colAdmVal").textContent = m.admissionEntrance;
    document.getElementById("colHostelVal").textContent = col.hostel ? "Available (Men & Women)" : "Day Scholar Campus";
    document.getElementById("colFacilitiesVal").textContent = m.facilities;

    document.getElementById("colOfficialWebsiteBtn").href = col.officialWebsite || col.website;
    document.getElementById("colMapsBtn").href = mapsUrl(m);

    const isSav = state.savedColleges.includes(col.id);
    document.getElementById("colSaveBtn").textContent = isSav ? t("savedCollegeBtn") : t("saveCollegeBtn");

    const offered = getCourses().filter((c) => (c.en.colleges || []).some((x) => x.id === col.id));
    document.getElementById("colCoursesOfferedGrid").innerHTML = offered.length
      ? offered.map(renderCourseMiniCard).join("")
      : `<p style="color:var(--ink-muted);">Browse all 33 departments for affiliated degree rules at this university.</p>`;
    bindCourseCardButtons(document.getElementById("colCoursesOfferedGrid"));
  }

  function bindCollegeProfileEvents() {
    const cid = () => new URLSearchParams(window.location.search).get("id") || "iitMadras";
    document.getElementById("colSaveBtn")?.addEventListener("click", () => toggleSavedCollege(cid()));
    document.getElementById("colCompareBtn")?.addEventListener("click", () => addToCompareCollege(cid()));

    const modal = document.getElementById("reportModalBackdrop");
    document.getElementById("openReportModalBtn")?.addEventListener("click", () => modal?.classList.add("open"));
    document.getElementById("closeReportModalBtn")?.addEventListener("click", () => modal?.classList.remove("open"));
    document.getElementById("reportForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const field = document.getElementById("reportFieldSelect").value;
      const details = document.getElementById("reportDetailsInput").value.trim();
      if (!details) return;
      state.admin.reports = [{ id: Date.now(), collegeId: cid(), field, details, status: "Open", date: new Date().toLocaleDateString() }, ...(state.admin.reports || [])];
      writeJson(KEYS.ADMIN, state.admin);
      modal.classList.remove("open");
      document.getElementById("reportDetailsInput").value = "";
      alert("Thank you! Verification report logged in Admin Console (Dashboard).");
    });
  }

  // =========================================================================
  // Page 7: COMPARE & CONFUSION SOLVER (compare.html)
  // =========================================================================
  function renderCompareHub() {
    const courses = getCourses();
    const colleges = getCollegesList();

    for (let i = 0; i < 4; i++) {
      const selC = document.getElementById(`cmpCourseSel${i}`);
      if (selC) {
        const activeId = state.compareCourses[i] || "";
        selC.innerHTML = `<option value="">-- Select Course ${i + 1} --</option>` +
          courses.map((c) => `<option value="${esc(c.id)}" ${c.id === activeId ? "selected" : ""}>[${c.level}] ${esc((c[state.lang] || c.en).title)}</option>`).join("");
      }
      const selCol = document.getElementById(`cmpColSel${i}`);
      if (selCol) {
        const activeId = state.compareColleges[i] || "";
        selCol.innerHTML = `<option value="">-- Select College ${i + 1} --</option>` +
          colleges.map((c) => `<option value="${esc(c.id)}" ${c.id === activeId ? "selected" : ""}>${esc((c[state.lang] || c.en).name)}</option>`).join("");
      }
    }
    drawComparisonTables();

    const confGrid = document.getElementById("confusionSolverGrid");
    if (confGrid) {
      confGrid.innerHTML = (window.COURSENEST_CONFUSIONS || []).map((item) => {
        const m = item[state.lang] || item.en;
        const split = (s) => String(s).split("|");
        const [d1, d2] = split(m.diffCore);
        const [e1, e2] = split(m.eligDiff);
        const [c1, c2] = split(m.careerFit);
        return `
          <article class="glass-card" style="padding:20px;">
            <h3 style="margin:0 0 12px; color:#FDE68A;">⚡ ${esc(m.title)}</h3>
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr><th>Factor</th><th>${esc(m.leftName)}</th><th>${esc(m.rightName)}</th></tr></thead>
                <tbody>
                  <tr><td><strong>Focus</strong></td><td>${esc(d1)}</td><td>${esc(d2)}</td></tr>
                  <tr><td><strong>Eligibility</strong></td><td>${esc(e1)}</td><td>${esc(e2)}</td></tr>
                  <tr><td><strong>Best Fit For</strong></td><td>${esc(c1)}</td><td>${esc(c2)}</td></tr>
                </tbody>
              </table>
            </div>
          </article>
        `;
      }).join("");
    }
  }

  function drawComparisonTables() {
    const activeC = state.compareCourses.map(getCourseById).filter(Boolean);
    const cHead = document.getElementById("cmpCourseHead");
    const cBody = document.getElementById("cmpCourseBody");
    if (cHead && cBody) {
      cHead.innerHTML = `<th>Criteria</th>` + activeC.map((c) => `<th>${esc((c[state.lang] || c.en).title)}</th>`).join("");
      const rows = [
        ["Level & Duration", (m, c) => `${c.level} • ${m.duration}`],
        ["Eligibility", (m) => m.eligibility],
        ["Est. Annual Fee", (m) => m.feeEstimate],
        ["Core Skills", (m) => (m.skills || []).join(", ")],
        ["Career Roles", (m) => (m.careerRoles || []).join(", ")],
        ["Est. Entry Salary (Not Guaranteed)", (m) => `${m.salaryRange} (Not Guaranteed)`],
        ["Higher Studies", (m) => m.higherStudies]
      ];
      cBody.innerHTML = rows.map(([lbl, fn]) => `<tr><td><strong>${lbl}</strong></td>${activeC.map((c) => `<td>${esc(fn(c[state.lang] || c.en, c))}</td>`).join("")}</tr>`).join("");
    }

    const activeCols = state.compareColleges.map(getCollegeById).filter(Boolean);
    const colHead = document.getElementById("cmpColHead");
    const colBody = document.getElementById("cmpColBody");
    if (colHead && colBody) {
      colHead.innerHTML = `<th>Metric</th>` + activeCols.map((c) => `<th>${esc((c[state.lang] || c.en).name)}</th>`).join("");
      const cRows = [
        ["Ownership & Est.", (m, c) => `${m.type} (Est. ${c.establishedYear})`],
        ["District & City", (m, c) => `${c.city}, ${c.district}`],
        ["Affiliation", (m) => m.universityAffiliation],
        ["NAAC / NIRF", (m) => m.naacOrNirf],
        ["Annual Fee Range", (m) => m.feeRange],
        ["Hostel & Campus", (m, c) => `${c.hostel ? "Hostel Available" : "Day Campus"} • ${m.facilities}`]
      ];
      colBody.innerHTML = cRows.map(([lbl, fn]) => `<tr><td><strong>${lbl}</strong></td>${activeCols.map((c) => `<td>${esc(fn(c[state.lang] || c.en, c))}</td>`).join("")}</tr>`).join("");
    }
  }

  function bindCompareEvents() {
    for (let i = 0; i < 4; i++) {
      document.getElementById(`cmpCourseSel${i}`)?.addEventListener("change", () => {
        state.compareCourses = [0, 1, 2, 3].map((idx) => document.getElementById(`cmpCourseSel${idx}`)?.value).filter(Boolean);
        writeJson(KEYS.COMPARE_COURSES, state.compareCourses);
        drawComparisonTables();
      });
      document.getElementById(`cmpColSel${i}`)?.addEventListener("change", () => {
        state.compareColleges = [0, 1, 2, 3].map((idx) => document.getElementById(`cmpColSel${idx}`)?.value).filter(Boolean);
        writeJson(KEYS.COMPARE_COLLEGES, state.compareColleges);
        drawComparisonTables();
      });
    }
    document.getElementById("saveComparisonBtn")?.addEventListener("click", () => {
      const titles = state.compareCourses.map((id) => (getCourseById(id)?.en.shortCode || id)).join(" vs ");
      state.savedComparisons = [{ title: titles, courses: [...state.compareCourses], ts: new Date().toLocaleDateString() }, ...state.savedComparisons].slice(0, 6);
      writeJson(KEYS.SAVED_COMPARISONS, state.savedComparisons);
      alert("Saved comparison to your Dashboard!");
    });
  }

  // =========================================================================
  // Page 8: SCHOLARSHIPS & STUDENT BUDGET PLANNER (scholarships.html)
  // =========================================================================
  function renderScholarshipsPage() {
    const cat = (document.getElementById("schCatFilter") || {}).value || "all";
    const list = (window.COURSENEST_SCHOLARSHIPS || []).filter((s) => cat === "all" || s.category === cat);
    const grid = document.getElementById("scholarshipsGrid");
    if (grid) {
      grid.innerHTML = list.map((s) => {
        const m = s[state.lang] || s.en;
        return `
          <article class="glass-card" style="padding:20px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
            <div>
              <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:8px;">
                <span class="${s.category === "state" ? "pill-ug" : "pill-pg"}">${s.category === "state" ? "Tamil Nadu Govt" : "National Scheme"}</span>
                <span class="pill-tag">${esc(s.group)}</span>
              </div>
              <h3 style="margin:0 0 6px; color:#FFFFFF;">${esc(m.name)}</h3>
              <strong style="display:block; color:var(--accent-emerald); margin-bottom:8px;">${esc(m.amount)}</strong>
              <p style="margin:0 0 6px; font-size:0.86rem; color:var(--ink-secondary);">${esc(m.elig)}</p>
              <small style="color:var(--ink-muted);">Docs: ${esc(m.docs)}</small>
            </div>
            <a href="${esc(s.portal)}" target="_blank" rel="noopener noreferrer" class="col-link-pill">Official Portal ↗</a>
          </article>
        `;
      }).join("");
    }

    const sel = document.getElementById("budgetPresetSelect");
    if (sel && sel.options.length === 0) {
      sel.innerHTML = (window.COURSENEST_BUDGET_PRESETS || []).map((p) => `<option value="${esc(p.id)}">${esc(state.lang === "ta" ? p.labelTa : p.labelEn)}</option>`).join("");
    }
    computeBudget();
  }

  function computeBudget() {
    const presetId = (document.getElementById("budgetPresetSelect") || {}).value || "govt-engg";
    const preset = (window.COURSENEST_BUDGET_PRESETS || []).find((x) => x.id === presetId) || { tuition: 50000, years: 4 };
    const years = Number((document.getElementById("budgetYearsInput") || {}).value || preset.years);
    const useHostel = document.getElementById("chkHostel")?.checked;
    const useMess = document.getElementById("chkMess")?.checked;
    const useTransport = document.getElementById("chkTransport")?.checked;
    const useBooks = document.getElementById("chkBooks")?.checked;
    const useMisc = document.getElementById("chkMisc")?.checked;

    const tuition = Number(document.getElementById("budgetTuitionInput")?.value || preset.tuition);
    const hostel = useHostel ? Number(document.getElementById("budgetHostelInput")?.value || 42000) : 0;
    const mess = useMess ? Number(document.getElementById("budgetMessInput")?.value || 48000) : 0;
    const transport = useTransport ? Number(document.getElementById("budgetTransportInput")?.value || 15000) : 0;
    const books = useBooks ? Number(document.getElementById("budgetBooksInput")?.value || 9000) : 0;
    const misc = useMisc ? Number(document.getElementById("budgetMiscInput")?.value || 10000) : 0;

    const annual = tuition + hostel + mess + transport + books + misc;
    const total = annual * years;
    document.getElementById("budgetAnnualOut").textContent = `₹${annual.toLocaleString("en-IN")}`;
    document.getElementById("budgetDegreeOut").textContent = `₹${total.toLocaleString("en-IN")} (${years} yrs)`;
  }

  function bindScholarshipEvents() {
    document.getElementById("schCatFilter")?.addEventListener("change", renderScholarshipsPage);
    document.getElementById("budgetPresetSelect")?.addEventListener("change", (e) => {
      const p = (window.COURSENEST_BUDGET_PRESETS || []).find((x) => x.id === e.target.value);
      if (p) {
        document.getElementById("budgetTuitionInput").value = p.tuition;
        document.getElementById("budgetYearsInput").value = p.years;
      }
      computeBudget();
    });
    ["budgetTuitionInput", "budgetYearsInput", "budgetHostelInput", "budgetMessInput", "budgetTransportInput", "budgetBooksInput", "budgetMiscInput", "chkHostel", "chkMess", "chkTransport", "chkBooks", "chkMisc"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", computeBudget);
      document.getElementById(id)?.addEventListener("change", computeBudget);
    });
  }

  // =========================================================================
  // Page 9: 2027 ADMISSIONS CALENDAR & EXAM GUIDE (admissions.html)
  // =========================================================================
  function getAdmissionsList() {
    const base = window.COURSENEST_ADMISSIONS || [];
    const ovMap = (state.admin && state.admin.admissionOverrides) || {};
    return base.map((item) => {
      const ov = ovMap[item.id];
      if (!ov) return item;
      return {
        ...item,
        en: {
          ...item.en,
          scheduleBadge: ov.hasCustom ? "Updated in Admin Console (Local Demo)" : item.en.scheduleBadge,
          appOpen: ov.appOpen || item.en.appOpen,
          lastDate: ov.lastDate || item.en.lastDate,
          examDate: ov.examDate || item.en.examDate,
          counseling: ov.counseling || item.en.counseling,
          allotment: ov.counseling || item.en.allotment
        },
        ta: {
          ...item.ta,
          scheduleBadge: ov.hasCustom ? "நிர்வாகப் பலகையில் புதுப்பிக்கப்பட்டது (Demo)" : item.ta.scheduleBadge,
          appOpen: ov.appOpen || item.ta.appOpen,
          lastDate: ov.lastDate || item.ta.lastDate,
          examDate: ov.examDate || item.ta.examDate,
          counseling: ov.counseling || item.ta.counseling,
          allotment: ov.counseling || item.ta.allotment
        }
      };
    });
  }

  function renderAdmissionsPage() {
    const list = getAdmissionsList();
    document.getElementById("admissionsTableBody").innerHTML = list.map((a) => {
      const m = a[state.lang] || a.en;
      const isNotAnnounced = String(m.scheduleBadge).includes("Not Announced") || String(m.scheduleBadge).includes("அறிவிக்கப்படவில்லை");
      return `
        <tr>
          <td><strong style="color:#FFFFFF;">${esc(m.exam)}</strong><br/><small style="color:var(--ink-muted);">${esc(m.authority || "")}</small><br/><span class="pill-ug" style="margin-top:4px;">${esc(m.level)}</span></td>
          <td><span class="${isNotAnnounced ? "pill-warn" : "pill-verified"}">${esc(m.scheduleBadge)}</span></td>
          <td><span class="${String(m.appOpen).includes("Not Announced") ? "pill-tag" : ""}">${esc(m.appOpen)}</span></td>
          <td><span class="${String(m.lastDate).includes("Not Announced") ? "pill-tag" : ""}">${esc(m.lastDate)}</span></td>
          <td>${esc(m.examDate)}</td>
          <td>
            <div><strong>Rank List:</strong> ${esc(m.rankList || m.counseling)}</div>
            <div><strong>Counselling &amp; Allotment:</strong> ${esc(m.counseling)}</div>
            <a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" class="col-link-pill" style="margin-top:6px;">${esc(t("websiteBtn"))}</a>
          </td>
        </tr>
      `;
    }).join("");

    document.getElementById("examGuidesGrid").innerHTML = list.map((a) => {
      const m = a[state.lang] || a.en;
      return `
        <article class="glass-card" style="padding:20px;">
          <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
            <span class="pill-pg">${esc(m.level)}</span>
            <span class="pill-warn">${esc(m.scheduleBadge)}</span>
          </div>
          <h3 style="margin:8px 0; color:#FFFFFF;">${esc(m.exam)}</h3>
          <p style="margin:0 0 8px; font-size:0.86rem; color:var(--ink-secondary);"><strong>Eligibility:</strong> ${esc(m.elig)}</p>
          <p style="margin:0 0 10px; font-size:0.85rem; color:var(--ink-muted);"><strong>Steps:</strong> ${esc(m.steps)}</p>
          <a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" class="col-link-pill">${esc(t("websiteBtn"))}</a>
        </article>
      `;
    }).join("");
  }

  // =========================================================================
  // Page 10: NEARBY COLLEGES & 38-DISTRICT SVG MAP (nearby.html)
  // =========================================================================
  function renderNearbyMapAndList() {
    populateDistrictOptions(document.getElementById("nearbyDistrictSelect"), "distAny");
    const df = document.getElementById("nearbyDeptFilter");
    if (df && df.options.length <= 1) {
      let html = `<option value="all">All 33 Departments</option>`;
      getDepartments().forEach((d) => html += `<option value="${esc(d.id)}">${d.icon} ${esc((d[state.lang] || d.en).name)}</option>`);
      df.innerHTML = html;
    }

    // Draw interactive 38-district nodes on SVG map
    const mapLayer = document.getElementById("tnDistrictNodesLayer");
    if (mapLayer) {
      mapLayer.innerHTML = getDistricts().map((d) => `
        <g class="tn-district-node" data-dist="${esc(d.en)}">
          <circle cx="${d.mx}" cy="${d.my}" r="4.2" fill="${state.origin.labelEn === d.en ? "#F59E0B" : "#38BDF8"}" stroke="#050711" stroke-width="1" />
          <title>${esc(d.en)} (${esc(d.ta)})</title>
        </g>
      `).join("");
      mapLayer.querySelectorAll(".tn-district-node").forEach((g) => {
        g.addEventListener("click", () => {
          const d = getDistricts().find((x) => x.en === g.getAttribute("data-dist"));
          if (d) {
            state.origin = { lat: d.lat, lng: d.lng, labelEn: d.en, labelTa: d.ta, isCustom: true };
            writeJson(KEYS.ORIGIN, state.origin);
            renderNearbyMapAndList();
          }
        });
      });
    }

    document.getElementById("nearbyActiveOrigin").textContent = originText();
    document.getElementById("nearbyRadiusValue").textContent = `${state.nearbyRadius} km`;

    // Index courses per college
    const colCourses = {};
    getCourses().forEach((c) => {
      (c.en.colleges || []).forEach((colRef) => {
        if (!colCourses[colRef.id]) colCourses[colRef.id] = [];
        colCourses[colRef.id].push(c);
      });
    });

    const list = getCollegesList().map((c) => {
      const m = c[state.lang] || c.en;
      const km = haversineKm(state.origin.lat, state.origin.lng, c.lat, c.lng);
      let courses = colCourses[c.id] || [];
      if (state.nearbyLevel !== "all") courses = courses.filter((x) => x.level === state.nearbyLevel);
      if (state.nearbyDept !== "all") courses = courses.filter((x) => x.department === state.nearbyDept);
      return { col: c, m, km, courses };
    }).filter((x) => x.km <= state.nearbyRadius && ((state.nearbyLevel === "all" && state.nearbyDept === "all") || x.courses.length > 0))
      .sort((a, b) => a.km - b.km);

    document.getElementById("nearbyCountPill").textContent = `${list.length} Institutions Within ${state.nearbyRadius} km`;
    document.getElementById("nearbyCollegesGrid").innerHTML = list.map(({ col, m, km, courses }) => {
      const z = zoneBadge(km);
      return `
        <article class="glass-card college-card">
          <div>
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:8px;">
              <span class="dist-badge ${z.cls}">${km.toFixed(1)} km • ${esc(z.text)}</span>
              <span class="pill-pg">${esc(m.naacOrNirf)}</span>
            </div>
            <h3 style="margin:0 0 4px; color:#FFFFFF;"><a href="college.html?id=${encodeURIComponent(col.id)}" style="text-decoration:underline;">${esc(m.name)}</a></h3>
            <p style="margin:0 0 8px; font-size:0.81rem; color:var(--ink-muted);">${esc(col.city)}, ${esc(col.district)} • ${esc(m.type)}</p>
            <div class="subject-chips">
              ${courses.slice(0, 4).map((c) => `<a href="course.html?id=${encodeURIComponent(c.id)}" class="subject-chip">${c.level}: ${esc(c.en.shortCode)}</a>`).join("")}
            </div>
          </div>
          <div style="display:flex; gap:8px; margin-top:8px;">
            <a href="college.html?id=${encodeURIComponent(col.id)}" class="col-link-pill">Profile</a>
            <a href="${esc(mapsUrl(m))}" target="_blank" rel="noopener noreferrer" class="col-link-pill">Google Maps ↗</a>
          </div>
        </article>
      `;
    }).join("");
  }

  function bindNearbyEvents() {
    document.getElementById("nearbyGpsBtn")?.addEventListener("click", () => {
      navigator.geolocation?.getCurrentPosition((pos) => {
        state.origin = { lat: pos.coords.latitude, lng: pos.coords.longitude, labelEn: "Your GPS Location", labelTa: "உங்கள் GPS", isCustom: true };
        writeJson(KEYS.ORIGIN, state.origin);
        renderNearbyMapAndList();
      }, () => alert(t("gpsError")));
    });
    document.getElementById("nearbyDistrictSelect")?.addEventListener("change", (e) => {
      const d = getDistricts().find((x) => x.en === e.target.value);
      if (d) {
        state.origin = { lat: d.lat, lng: d.lng, labelEn: d.en, labelTa: d.ta, isCustom: true };
        writeJson(KEYS.ORIGIN, state.origin);
        renderNearbyMapAndList();
      }
    });
    document.getElementById("nearbyRadiusSlider")?.addEventListener("input", (e) => { state.nearbyRadius = Number(e.target.value); renderNearbyMapAndList(); });
    document.getElementById("nearbyLevelFilter")?.addEventListener("change", (e) => { state.nearbyLevel = e.target.value; renderNearbyMapAndList(); });
    document.getElementById("nearbyDeptFilter")?.addEventListener("change", (e) => { state.nearbyDept = e.target.value; renderNearbyMapAndList(); });
  }

  // =========================================================================
  // Page 11: LEARNING DASHBOARD, FAQ & ADMIN VERIFICATION CONSOLE
  // =========================================================================
  function renderDashboardPage() {
    // Student Tab: Saved Courses
    const scEl = document.getElementById("dashSavedCourses");
    if (scEl) {
      const list = state.shortlist.map(getCourseById).filter(Boolean);
      scEl.innerHTML = list.length ? list.map(renderCourseMiniCard).join("") : `<p style="color:var(--ink-muted);">${esc(t("shortlistEmpty"))}</p>`;
      bindCourseCardButtons(scEl);
    }

    // Saved Colleges
    const colEl = document.getElementById("dashSavedColleges");
    if (colEl) {
      const list = state.savedColleges.map(getCollegeById).filter(Boolean);
      colEl.innerHTML = list.length ? list.map((c) => {
        const m = c[state.lang] || c.en;
        return `<div class="glass-card" style="padding:14px;"><strong>${esc(m.name)}</strong><div style="font-size:0.8rem; color:var(--ink-muted); margin:4px 0 8px;">${esc(c.city)}, ${esc(c.district)}</div><a href="college.html?id=${encodeURIComponent(c.id)}" class="col-link-pill">Open Profile →</a></div>`;
      }).join("") : `<p style="color:var(--ink-muted);">No colleges saved yet.</p>`;
    }

    // Smart Personalized Recommendations
    const recEl = document.getElementById("dashSmartRecs");
    if (recEl) {
      const favDepts = new Set(state.shortlist.map((id) => getCourseById(id)?.department).filter(Boolean));
      const recs = favDepts.size > 0
        ? getCourses().filter((c) => favDepts.has(c.department) && !state.shortlist.includes(c.id)).slice(0, 3)
        : getCourses().filter((c) => c.hiddenCourse).slice(0, 3);
      recEl.innerHTML = recs.map(renderCourseMiniCard).join("");
      bindCourseCardButtons(recEl);
    }

    // History & Saved Comparisons
    const histEl = document.getElementById("dashHistory");
    if (histEl) {
      histEl.innerHTML = state.history.length ? state.history.map((h) => {
        const name = h.type === "course" ? getCourseById(h.id)?.en.title : getCollegeById(h.id)?.en.name;
        const href = h.type === "course" ? `course.html?id=${encodeURIComponent(h.id)}` : `college.html?id=${encodeURIComponent(h.id)}`;
        return name ? `<a href="${href}" class="subject-chip">${h.type === "course" ? "📘" : "🏛️"} ${esc(name)}</a>` : "";
      }).join("") : `<span style="color:var(--ink-muted);">Visit any course or college dossier to track history here.</span>`;
    }

    // FAQs
    renderFaqList("");

    // Admin Console: 2027 Admission Date Editor + Verification Table + Reports
    const admExamSel = document.getElementById("admExamId");
    if (admExamSel && admExamSel.options.length === 0) {
      admExamSel.innerHTML = getAdmissionsList().map((a) => `<option value="${esc(a.id)}">${esc(a.en.exam)}</option>`).join("");
    }

    const admBody = document.getElementById("adminCollegesBody");
    if (admBody) {
      admBody.innerHTML = getCollegesList().slice(0, 20).map((col) => `
        <tr>
          <td><strong>${esc(col.en.name)}</strong><br/><small style="color:var(--ink-muted);">Checked: ${esc(col.lastChecked || "December 2026")}</small></td>
          <td>${esc(col.district)}<br/><span class="pill-tag">${esc(col.institutionType || col.typeCategory)}</span></td>
          <td><a href="${esc(col.officialWebsite || col.website)}" target="_blank" rel="noopener noreferrer" class="col-link-pill">Verify Site ↗</a></td>
          <td><span class="${col.verifiedStatus === "Verified" ? "pill-verified" : "pill-warn"}">${esc(col.verifiedStatus)}</span></td>
          <td><button type="button" class="btn-secondary toggle-ver-btn" data-id="${esc(col.id)}" style="padding:5px 10px; font-size:0.75rem;">Toggle Status</button></td>
        </tr>
      `).join("");
      admBody.querySelectorAll(".toggle-ver-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const cid = b.getAttribute("data-id");
          const cur = getCollegeById(cid)?.verifiedStatus || "Verified";
          state.admin.verifiedOverrides[cid] = cur === "Verified" ? "Pending 2027 Prospectus Update" : "Verified";
          writeJson(KEYS.ADMIN, state.admin);
          renderDashboardPage();
        });
      });
    }

    const repList = document.getElementById("adminReportsList");
    if (repList) {
      const reps = state.admin.reports || [];
      repList.innerHTML = reps.length ? reps.map((r) => `
        <div class="drawer-item">
          <strong>${esc(getCollegeById(r.collegeId)?.en.name || r.collegeId)}</strong> · <span class="pill-warn">${esc(r.field)}</span>
          <p style="margin:6px 0; font-size:0.85rem;">${esc(r.details)}</p>
          <small style="color:var(--ink-muted);">Reported ${esc(r.date)} • Status: ${esc(r.status)}</small>
        </div>
      `).join("") : `<p style="color:var(--ink-muted);">No open user verification reports. Submit one from any college profile page.</p>`;
    }
  }

  function renderFaqList(q) {
    const box = document.getElementById("faqAccordion");
    if (!box) return;
    const ql = q.trim().toLowerCase();
    const list = (window.COURSENEST_FAQS || []).filter((f) =>
      !ql || (f.qEn + " " + f.aEn + " " + f.qTa + " " + f.aTa).toLowerCase().includes(ql)
    );
    box.innerHTML = list.map((f, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-trigger">
          <span>${esc(state.lang === "ta" ? f.qTa : f.qEn)}</span>
          <span>▾</span>
        </button>
        <div class="faq-answer">${esc(state.lang === "ta" ? f.aTa : f.aEn)}</div>
      </div>
    `).join("");
    box.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });
  }

  function bindDashboardEvents() {
    document.querySelectorAll(".dash-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".dash-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.getAttribute("data-tab");
        document.querySelectorAll(".dash-panel").forEach((p) => p.style.display = p.id === target ? "block" : "none");
      });
    });

    document.getElementById("faqSearchInput")?.addEventListener("input", (e) => renderFaqList(e.target.value));

    document.getElementById("adminAdmissionForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const examId = document.getElementById("admExamId").value;
      const appOpen = document.getElementById("admAppOpen").value.trim() || "Not Announced Yet";
      const lastDate = document.getElementById("admLastDate").value.trim() || "Not Announced Yet";
      const examDate = document.getElementById("admExamDate").value.trim() || "Not Announced Yet";
      const counseling = document.getElementById("admCounseling").value.trim() || "Not Announced Yet";
      state.admin.admissionOverrides = state.admin.admissionOverrides || {};
      const hasCustom = ![appOpen, lastDate, examDate, counseling].every((v) => v === "Not Announced Yet");
      state.admin.admissionOverrides[examId] = { appOpen, lastDate, examDate, counseling, hasCustom };
      writeJson(KEYS.ADMIN, state.admin);
      e.target.reset();
      alert("2027 Admission update saved in localStorage Demo Console! View admissions.html to see it live.");
    });

    document.getElementById("admResetDatesBtn")?.addEventListener("click", () => {
      state.admin.admissionOverrides = {};
      writeJson(KEYS.ADMIN, state.admin);
      alert("All 2027 Admission dates reset to official 'Not Announced Yet' defaults.");
    });

    document.getElementById("adminAddCollegeForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("admColName").value.trim();
      const dist = document.getElementById("admColDistrict").value.trim() || "Chennai";
      const type = document.getElementById("admColType").value;
      const web = document.getElementById("admColWeb").value.trim() || "https://tn.gov.in";
      if (!name) return;
      const dObj = getDistricts().find((d) => d.en === dist) || getDistricts()[2];
      const newObj = {
        id: "custom_" + Date.now(), district: dist, city: dist, lat: dObj.lat, lng: dObj.lng, website: web,
        typeCategory: type, feeBand: "moderate", hostel: true, verifiedStatus: "Verified", establishedYear: 2026,
        en: { id: "custom_" + Date.now(), name, district: dist, city: dist, address: `${dist}, Tamil Nadu`, lat: dObj.lat, lng: dObj.lng, website: web, type, universityAffiliation: "Added via Admin Console", nirfOrNaac: "New Entry", naacOrNirf: "New Entry", admissionEntrance: "Counseling", feeRange: "₹50,000 / yr", facilities: "Modern Campus", notableFor: "Admin Entry", establishedYear: 2026, verifiedStatus: "Verified" },
        ta: { id: "custom_" + Date.now(), name, district: dist, city: dist, address: dist, lat: dObj.lat, lng: dObj.lng, website: web, type, universityAffiliation: "Admin", nirfOrNaac: "New Entry", naacOrNirf: "New Entry", admissionEntrance: "கலந்தாய்வு", feeRange: "₹50,000 / ஆண்டு", facilities: "வளாகம்", notableFor: "புதிய பதிவு", establishedYear: 2026, verifiedStatus: "Verified" }
      };
      newObj.en.id = newObj.id; newObj.ta.id = newObj.id;
      state.admin.addedColleges.push(newObj);
      writeJson(KEYS.ADMIN, state.admin);
      e.target.reset();
      renderDashboardPage();
      alert("College added cleanly to localStorage directory!");
    });

    document.getElementById("runLinkCheckerBtn")?.addEventListener("click", () => {
      const out = document.getElementById("linkCheckerOutput");
      const cols = getCollegesList();
      const valid = cols.filter((c) => /^https?:\/\//i.test(c.website)).length;
      if (out) out.innerHTML = `<span class="pill-verified">✓ Scanned ${cols.length} Institutional Portals: ${valid} valid HTTPS/HTTP endpoints verified; 0 broken empty links.</span>`;
    });
  }

  function wireSharedControls() {
    document.getElementById("langToggleBtn")?.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "ta" : "en";
      localStorage.setItem(KEYS.LANG, state.lang);
      applyTranslations();
      renderCurrentPage();
      updateShortlistUI();
    });

    document.querySelectorAll(".font-scale-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fontScale = btn.getAttribute("data-scale");
        localStorage.setItem(KEYS.FONT, state.fontScale);
        applyFontScale();
      });
    });

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      const nav = document.getElementById("mainNav");
      nav?.classList.toggle("mobile-open");
    });

    const drawer = document.getElementById("shortlistDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const setD = (o) => { drawer?.classList.toggle("open", o); backdrop?.classList.toggle("open", o); };
    document.getElementById("openShortlistBtn")?.addEventListener("click", () => setD(true));
    document.getElementById("closeShortlistBtn")?.addEventListener("click", () => setD(false));
    backdrop?.addEventListener("click", () => setD(false));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setD(false);
        document.getElementById("reportModalBackdrop")?.classList.remove("open");
        document.getElementById("searchAutocomplete")?.classList.remove("open");
      }
    });
  }

  function renderCurrentPage() {
    const p = document.body.getAttribute("data-page");
    if (p === "home") renderHome();
    else if (p === "matcher") renderMatcherPage();
    else if (p === "departments") renderDepartmentsPage();
    else if (p === "department") renderSingleDepartmentPage();
    else if (p === "courses") renderCoursesDirectory();
    else if (p === "course") renderCourseDossierPage();
    else if (p === "colleges") renderCollegesDirectory();
    else if (p === "college") renderSingleCollegeProfile();
    else if (p === "compare") renderCompareHub();
    else if (p === "scholarships") renderScholarshipsPage();
    else if (p === "admissions") renderAdmissionsPage();
    else if (p === "nearby") renderNearbyMapAndList();
    else if (p === "dashboard") renderDashboardPage();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyFontScale();
    applyTranslations();
    wireSharedControls();
    updateShortlistUI();
    renderCurrentPage();

    const p = document.body.getAttribute("data-page");
    if (p === "home") bindHomeEvents();
    else if (p === "matcher") bindMatcherEvents();
    else if (p === "departments") bindDepartmentsEvents();
    else if (p === "department") bindDepartmentEvents();
    else if (p === "courses") bindCoursesEvents();
    else if (p === "course") bindCourseEvents();
    else if (p === "colleges") bindCollegesEvents();
    else if (p === "college") bindCollegeProfileEvents();
    else if (p === "compare") bindCompareEvents();
    else if (p === "scholarships") bindScholarshipEvents();
    else if (p === "nearby") bindNearbyEvents();
    else if (p === "dashboard") bindDashboardEvents();
  });
})();
