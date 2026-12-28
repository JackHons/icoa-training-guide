(function () {
  "use strict";

  const DATA = window.ICOA_DATA;
  if (!DATA) {
    console.error("ICOA_DATA failed to load.");
    return;
  }

  const STORAGE_KEY = "icoa_macau_2027_progress_v1";
  const THEME_KEY = "icoa_macau_2027_theme";
  const LANG_KEY = "icoa_macau_2027_lang";

  const state = {
    lang: loadLang(),
    view: "roadmap",
    checked: loadChecked(),
    domainFilter: "all",
    tierFilter: "all",
    searchQuery: "",
    platformDomain: "all",
    platformSearch: "",
    drillModule: "all",
    drillStatus: "all",
    drillChoices: {},
    drillFeedback: {},
    drillHintOpen: {},
    drillSolOpen: {},
    timerSeconds: 25 * 60,
    timerPresetMinutes: 25,
    timerInterval: null,
    timerPhase: "idle" // idle | running | paused | finished
  };

  /* ---------- Localization Helpers ---------- */
  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  }

  function saveLang() {
    try {
      localStorage.setItem(LANG_KEY, state.lang);
    } catch {
      // ignore
    }
  }

  function ui() {
    return DATA.ui[state.lang] || DATA.ui.en;
  }

  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[state.lang] !== undefined ? val[state.lang] : val.en || "";
  }

  /* ---------- Persistence & Utilities ---------- */
  function loadChecked() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveChecked() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.checked));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineCode(escapedStr) {
    return escapedStr.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function copyText(text, btnEl) {
    const strings = ui();
    const onSuccess = () => {
      if (btnEl) {
        const orig = btnEl.textContent;
        btnEl.textContent = strings.copiedBtn;
        btnEl.classList.add("copied");
        setTimeout(() => {
          btnEl.textContent = orig;
          btnEl.classList.remove("copied");
        }, 1400);
      }
      showToast(strings.toastCopied);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      cb();
    } catch {
      showToast(ui().toastCopyFail);
    }
    document.body.removeChild(ta);
  }

  function renderLinkAttrs(url) {
    if (url.startsWith("#")) {
      return `href="${escapeHtml(url)}" data-internal-anchor="${escapeHtml(url)}"`;
    }
    return `href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"`;
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  /* ---------- Static UI Language Binding ---------- */
  function applyStaticI18n() {
    const s = ui();
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    document.title = s.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", s.pageDesc);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === state.lang);
    });

    setText("ui-skip-link", s.skipLink);
    setText("ui-brand-title", s.brandTitle);
    setText("ui-brand-sub", s.brandSub);

    setText("ui-tab-roadmap", s.tabs.roadmap);
    setText("ui-tab-mindmap", s.tabs.mindmap);
    setText("ui-tab-drills", s.tabs.drills);
    setText("ui-tab-cli", s.tabs.cli);
    setText("ui-tab-platforms", s.tabs.platforms);
    setText("ui-tab-readiness", s.tabs.readiness);

    const miniProg = document.getElementById("ui-mini-progress");
    if (miniProg) miniProg.title = s.miniProgressTitle;
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.title = s.themeToggleTitle;
      themeBtn.setAttribute("aria-label", s.themeToggleTitle);
    }
    const repoBtn = document.getElementById("ui-repo-btn");
    if (repoBtn) {
      repoBtn.title = s.repoTitle;
      repoBtn.setAttribute("aria-label", s.repoTitle);
    }

    setText("ui-hero-eyebrow", s.heroEyebrow);
    setText("ui-hero-h1-main", s.heroH1Part1);
    setText("ui-hero-h1-accent", s.heroH1Accent);
    setText("hero-desc", s.heroDesc);
    setText("ui-cta-roadmap", s.ctaRoadmap);
    setText("ui-cta-mindmap", s.ctaMindmap);
    setText("ui-cta-drills", s.ctaDrills);
    setText("ui-cta-cli", s.ctaCli);
    setText("ui-cta-official", s.ctaOfficial);
    setText("ui-cta-mcs", s.ctaMcs);

    setText("ui-dashboard-title", s.dashboardTitle);
    setText("btn-export-progress", s.btnExport);
    setText("ui-btn-import", s.btnImport);
    setText("btn-reset-progress", s.btnReset);
    setText("ui-meter-t1", s.meterT1);
    setText("ui-meter-pre", s.meterPre);
    setText("ui-meter-t2", s.meterT2);
    setText("ui-meter-ready", s.meterReady);
    setText("ui-meter-drills", s.meterDrills);
    setText("ui-stats-footnote", s.statsFootnote);

    setText("ui-l1-tag", s.layer1Tag);
    setText("ui-l1-title", s.layer1Title);
    setText("ui-l1-lead", s.layer1Lead);
    setText("ui-l1-cta", s.layer1Cta);

    setText("ui-l2-tag", s.layer2Tag);
    setText("ui-l2-title", s.layer2Title);
    setText("ui-l2-lead", s.layer2Lead);

    const roadmapSearch = document.getElementById("roadmap-search");
    if (roadmapSearch) roadmapSearch.placeholder = s.searchRoadmapPlaceholder;
    const clearSearch = document.getElementById("clear-roadmap-search");
    if (clearSearch) clearSearch.setAttribute("aria-label", s.clearSearchLabel);

    setText("ui-dom-all", s.domainFilterAll);
    setText("ui-tier-all", s.tierFilterAll);
    setText("ui-tier-t1", s.tierFilterT1);
    setText("ui-tier-t2", s.tierFilterT2);
    setText("ui-tier-todo", s.tierFilterTodo);
    setText("ui-tier-done", s.tierFilterDone);
    setText("ui-empty-roadmap", s.emptyRoadmap);
    setText("btn-clear-all-filters", s.btnClearFilters);

    setText("ui-cli-demos-tag", s.cliDemosTag);
    setText("ui-cli-demos-title", s.cliDemosTitle);
    setText("ui-cli-demos-lead", s.cliDemosLead);

    setText("ui-cli-tag", s.cliTag);
    setText("ui-cli-title", s.cliTitle);
    setText("cli-md-link", s.cliMdBtn);
    const cliMdLink = document.getElementById("cli-md-link");
    if (cliMdLink) cliMdLink.href = DATA.meta.guideUrl[state.lang];
    setText("ui-cli-badge1", s.cliBadge1);
    setText("ui-cli-badge1-text", s.cliBadge1Text);
    setText("ui-cli-badge2", s.cliBadge2);
    setText("ui-cli-badge2-text", s.cliBadge2Text);

    // Drills static strings
    const dr = s.drills;
    setText("ui-drills-tag", dr.tag);
    setText("ui-drills-title", dr.title);
    setText("ui-drills-lead", dr.lead);
    setText("ui-drills-score-label", dr.scoreLabel);
    setText("ui-dmod-all", dr.filterAll);
    setText("ui-dmod-prereq", dr.filterPrereq);
    setText("ui-dmod-crypto", dr.filterCrypto);
    setText("ui-dmod-forensics", dr.filterForensics);
    setText("ui-dmod-reverse", dr.filterReverse);
    setText("ui-dmod-ai", dr.filterAi);
    setText("ui-dmod-eai", dr.filterEai);
    setText("ui-dstat-all", dr.statusAll);
    setText("ui-dstat-unsolved", dr.statusUnsolved);
    setText("ui-dstat-solved", dr.statusSolved);

    setText("ui-plat-tag", s.platTag);
    setText("ui-plat-title", s.platTitle);
    setText("ui-plat-lead", s.platLead);
    const platSearch = document.getElementById("platform-search");
    if (platSearch) platSearch.placeholder = s.searchPlatPlaceholder;
    setText("ui-pdom-all", s.platDomainAll);
    setText("ui-pdom-prereq", s.domainLabels.prereq);

    setText("ui-l3-tag", s.layer3Tag);
    setText("ui-l3-title", s.layer3Title);
    setText("ui-l3-lead", s.layer3Lead);

    setText("ui-l4-tag", s.layer4Tag);
    setText("ui-l4-title", s.layer4Title);

    setText("ui-timer-tag", s.timerTag);
    setText("ui-timer-title", s.timerTitle);
    setText("ui-timer-desc", s.timerDesc);
    setText("ui-timer-p15", s.timerPreset15);
    setText("ui-timer-p25", s.timerPreset25);
    setText("ui-timer-p30", s.timerPreset30);
    setText("timer-reset", s.timerReset);
    syncTimerButtonLabel();

    setText("ui-footer-title", s.footerTitle);
    const footerNote = document.getElementById("ui-footer-note");
    if (footerNote) {
      footerNote.innerHTML = `${escapeHtml(s.footerDisclaimerBefore)}<a href="${escapeHtml(
        DATA.meta.organizerUrl
      )}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.footerMcs)}</a>${escapeHtml(
        s.footerAnd
      )}<a href="${escapeHtml(DATA.meta.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
        s.footerOfficial
      )}</a>${escapeHtml(s.footerDisclaimerAfter)}`;
    }
    setText("ui-footer-repo", s.footerLinkRepo);
    setText("ui-footer-guide", s.footerLinkGuide);
    const footerGuide = document.getElementById("ui-footer-guide");
    if (footerGuide) footerGuide.href = DATA.meta.guideUrl[state.lang];
    setText("ui-footer-mindmap", s.footerLinkMindmap);
    setText("ui-footer-data", s.footerLinkData);

    // Mind map static strings
    const mmUi = s.mindmap;
    setText("ui-mm-tag", mmUi.tag);
    setText("ui-mm-title", mmUi.title);
    setText("ui-mm-lead", mmUi.lead);
    setText("mm-export-svg", mmUi.btnExportSvg);
    setText("ui-mm-layout-bi", mmUi.layoutBilateral);
    setText("ui-mm-layout-tree", mmUi.layoutTree);
    setText("ui-mm-preset-all", mmUi.presetAll);
    setText("ui-mm-preset-t1", mmUi.presetTier1);
    setText("ui-mm-preset-dom", mmUi.presetDomains);
    const mmSearch = document.getElementById("mm-search");
    if (mmSearch) mmSearch.placeholder = mmUi.searchPlaceholder;
    setText("mm-fit", mmUi.btnFit);
    const fsShell = document.getElementById("mm-workspace-shell");
    const isFs = fsShell && fsShell.classList.contains("is-fullscreen");
    setText("mm-fullscreen", isFs ? mmUi.btnExitFullscreen : mmUi.btnFullscreen);
    setText("ui-mm-leg-t1", mmUi.legendT1);
    setText("ui-mm-leg-t2", mmUi.legendT2);
    setText("ui-mm-leg-done", mmUi.legendDone);
    setText("ui-mm-leg-hint", mmUi.legendHint);
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      saved = null;
    }
    applyTheme(saved === "light" ? "light" : "dark");

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        if (window.ICOA_MINDMAP) window.ICOA_MINDMAP.render(false);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {
          // ignore
        }
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
  }

  /* ---------- View Navigation ---------- */
  function switchView(viewName, scrollSelector) {
    const valid = ["roadmap", "mindmap", "drills", "cli", "platforms", "readiness"];
    const targetView = valid.includes(viewName) ? viewName : "roadmap";
    state.view = targetView;

    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `view-${targetView}`);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.view === targetView);
    });

    if (targetView === "mindmap" && window.ICOA_MINDMAP) {
      requestAnimationFrame(() => window.ICOA_MINDMAP.render(true));
    }

    if (scrollSelector) {
      requestAnimationFrame(() => {
        const target = document.querySelector(scrollSelector);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleInternalAnchor(hash) {
    if (hash === "#mindmap" || hash === "#mindmap-section") {
      switchView("mindmap", "#mindmap-section");
    } else if (hash === "#drills" || hash === "#drills-section") {
      switchView("drills", "#drills-section");
    } else if (hash === "#cli-demos") {
      switchView("cli", "#cli-demos");
    } else if (hash === "#icoa-cli-lab" || hash === "#icoa-ai-discipline" || hash === "#wsl-lab" || hash === "#wsl-ai-discipline") {
      const normalized =
        hash === "#wsl-lab" ? "#icoa-cli-lab" : hash === "#wsl-ai-discipline" ? "#icoa-ai-discipline" : hash;
      switchView("cli", normalized);
    } else if (hash === "#platforms-section" || hash === "#platforms") {
      switchView("platforms", "#platforms-section");
    } else if (hash === "#readiness-section" || hash === "#readiness") {
      switchView("readiness", "#readiness-section");
    } else {
      switchView("roadmap", hash && hash !== "#roadmap" ? hash : "#domains-section");
    }
  }

  /* ---------- Render Layer 1: Prerequisites ---------- */
  function renderPrerequisites() {
    const container = document.getElementById("prereq-grid");
    if (!container) return;
    const s = ui();

    container.innerHTML = DATA.prerequisites
      .map((pre) => {
        const pointsHtml = pre.points
          .map((pt) => {
            const done = !!state.checked[pt.id];
            const tagsHtml = pt.tags.map((tag) => `<span class="kw-chip">${escapeHtml(tag)}</span>`).join("");
            const linksHtml = pt.links
              .map((lk) => {
                const suffix = lk.url.startsWith("#") ? "" : " ↗";
                const cls = lk.kind === "doc" ? "link-chip kind-doc" : "link-chip";
                return `<a class="${cls}" ${renderLinkAttrs(lk.url)}>${escapeHtml(t(lk.label))}${suffix}</a>`;
              })
              .join("");

            return `
              <div class="check-item ${done ? "is-done" : ""}" data-check-row="${escapeHtml(pt.id)}">
                <input
                  type="checkbox"
                  class="check-box"
                  id="chk-${escapeHtml(pt.id)}"
                  data-check-id="${escapeHtml(pt.id)}"
                  ${done ? "checked" : ""}
                />
                <div class="check-body">
                  <label class="check-title" for="chk-${escapeHtml(pt.id)}">${escapeHtml(t(pt.text))}</label>
                  <div class="tag-row">${tagsHtml}</div>
                  <div class="link-row">${linksHtml}</div>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="prereq-card">
            <div class="prereq-head">
              <span class="code-pill">${escapeHtml(pre.code)}</span>
              <h3>${escapeHtml(t(pre.title))}</h3>
            </div>
            <p class="prereq-summary">${escapeHtml(t(pre.summary))}</p>
            <div class="prereq-list">${pointsHtml}</div>
            <div class="cmd-inline">
              <code>${escapeHtml(pre.quickCommand)}</code>
              <button type="button" class="copy-btn" data-copy="${escapeHtml(pre.quickCommand)}">${escapeHtml(s.copyBtn)}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Render Layer 2: Five Core Domains ---------- */
  function matchesKnowledgePoint(kp, domain, query) {
    if (!query) return true;
    const hay = [
      domain.name,
      domain.zhName,
      kp.title.en,
      kp.title.zh,
      kp.detail.en,
      kp.detail.zh,
      ...(kp.keywords || []),
      ...(kp.links || []).flatMap((l) => [l.label.en, l.label.zh])
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  }

  function renderDomains() {
    const container = document.getElementById("domains-container");
    const emptyEl = document.getElementById("roadmap-empty");
    if (!container) return;

    const s = ui();
    const query = state.searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    const cardsHtml = DATA.domains
      .filter((d) => state.domainFilter === "all" || d.id === state.domainFilter)
      .map((domain) => {
        const filterList = (items, tierKey) => {
          if (state.tierFilter === "tier1" && tierKey !== "tier1") return [];
          if (state.tierFilter === "tier2" && tierKey !== "tier2") return [];
          return items.filter((kp) => {
            const done = !!state.checked[kp.id];
            if (state.tierFilter === "todo" && done) return false;
            if (state.tierFilter === "done" && !done) return false;
            return matchesKnowledgePoint(kp, domain, query);
          });
        };

        const t1Filtered = filterList(domain.tier1, "tier1");
        const t2Filtered = filterList(domain.tier2, "tier2");

        if (t1Filtered.length === 0 && t2Filtered.length === 0) return "";
        visibleCount++;

        const t1Done = domain.tier1.filter((kp) => state.checked[kp.id]).length;
        const t2Done = domain.tier2.filter((kp) => state.checked[kp.id]).length;

        const renderPathLinks = (arr) =>
          arr
            .map(
              (item) =>
                `<a class="path-link" ${renderLinkAttrs(item.url)}>${escapeHtml(t(item.label))}${
                  item.url.startsWith("#") ? "" : " ↗"
                }</a>`
            )
            .join('<span class="path-arrow" aria-hidden="true">→</span>');

        const renderKpRows = (items) =>
          items
            .map((kp) => {
              const done = !!state.checked[kp.id];
              const kwHtml = (kp.keywords || [])
                .map((k) => `<span class="kw-chip">${escapeHtml(k)}</span>`)
                .join("");
              const linksHtml = (kp.links || [])
                .map(
                  (lk) =>
                    `<a class="platform-jump" ${renderLinkAttrs(lk.url)}>${escapeHtml(t(lk.label))}${
                      lk.url.startsWith("#") ? "" : " ↗"
                    }</a>`
                )
                .join("");

              return `
                <div class="kp-row ${done ? "is-done" : ""}" data-check-row="${escapeHtml(kp.id)}">
                  <input
                    type="checkbox"
                    class="check-box"
                    id="chk-${escapeHtml(kp.id)}"
                    data-check-id="${escapeHtml(kp.id)}"
                    ${done ? "checked" : ""}
                  />
                  <div class="kp-main">
                    <label class="kp-title" for="chk-${escapeHtml(kp.id)}">${escapeHtml(t(kp.title))}</label>
                    <p class="kp-detail">${escapeHtml(t(kp.detail))}</p>
                    <div class="tag-row">${kwHtml}</div>
                  </div>
                  <div class="kp-links">${linksHtml}</div>
                </div>
              `;
            })
            .join("");

        const cheatsHtml = (domain.cheatsheet || [])
          .map(
            (c) => `
            <div class="cheat-item">
              <div class="cheat-head">
                <span>${escapeHtml(t(c.label))}</span>
                <button type="button" class="copy-btn" data-copy="${escapeHtml(c.cmd)}">${escapeHtml(s.copyBtn)}</button>
              </div>
              <pre><code>${escapeHtml(c.cmd)}</code></pre>
            </div>
          `
          )
          .join("");

        const domainHeadingSub = state.lang === "zh" ? `<span class="domain-zh">${escapeHtml(domain.zhName)}</span>` : "";

        return `
          <article class="domain-card" id="domain-${escapeHtml(domain.id)}" data-accent="${escapeHtml(domain.accent)}">
            <div class="domain-header">
              <div class="domain-title-wrap">
                <span class="domain-num">${escapeHtml(domain.number)}</span>
                <div>
                  <h3>${escapeHtml(domain.name)} ${domainHeadingSub}</h3>
                  <p class="domain-goal"><strong>${escapeHtml(s.goalPrefix)}</strong>${escapeHtml(t(domain.goal))}</p>
                </div>
              </div>
              <div class="domain-progress-badges">
                <span class="dom-stat">Tier 1 <strong data-dom-t1="${escapeHtml(domain.id)}">${t1Done}/${domain.tier1.length}</strong></span>
                <span class="dom-stat">Tier 2 <strong data-dom-t2="${escapeHtml(domain.id)}">${t2Done}/${domain.tier2.length}</strong></span>
              </div>
            </div>

            <div class="path-strip">
              <div class="path-line">
                <span class="path-label t1">${escapeHtml(s.pathT1Label)}</span>
                ${renderPathLinks(domain.tier1Path)}
              </div>
              <div class="path-line">
                <span class="path-label t2">${escapeHtml(s.pathT2Label)}</span>
                ${renderPathLinks(domain.tier2Path)}
              </div>
            </div>

            <div class="domain-body">
              ${
                t1Filtered.length
                  ? `
                <div class="tier-block">
                  <div class="tier-block-head">
                    <span class="tier-pill tier1">${escapeHtml(s.tier1Heading)}</span>
                  </div>
                  <div class="kp-list">${renderKpRows(t1Filtered)}</div>
                </div>
              `
                  : ""
              }

              ${
                t2Filtered.length
                  ? `
                <div class="tier-block">
                  <div class="tier-block-head">
                    <span class="tier-pill tier2">${escapeHtml(s.tier2Heading)}</span>
                  </div>
                  <div class="kp-list">${renderKpRows(t2Filtered)}</div>
                </div>
              `
                  : ""
              }

              <details class="cheatsheet-details">
                <summary>${escapeHtml(s.cheatsheetSummary(domain.name, domain.cheatsheet.length))}</summary>
                <div class="cheatsheet-grid">${cheatsHtml}</div>
              </details>

              ${renderDomainPracticeLink(domain.id)}
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = cardsHtml;
    if (emptyEl) emptyEl.hidden = visibleCount > 0;
  }

  function renderDomainPracticeLink(domainId) {
    const P = window.ICOA_PRACTICE;
    if (!P || !P.questions) return "";
    const count = P.questions.filter((q) => q.module === domainId).length;
    if (!count) return "";
    return `
      <div class="domain-practice-row">
        <button type="button" class="btn btn-outline-teal" data-open-drills-mod="${escapeHtml(domainId)}">
          ${escapeHtml(ui().domainPracticeBtn(count))}
        </button>
      </div>
    `;
  }

  /* ---------- Render View 3: Module Practice Drills ---------- */
  function renderDrills() {
    const P = window.ICOA_PRACTICE;
    const listEl = document.getElementById("drills-list");
    if (!listEl || !P || !P.questions) return;

    const s = ui();
    const dr = s.drills;

    const filtered = P.questions.filter((q) => {
      if (state.drillModule !== "all" && q.module !== state.drillModule) return false;
      const solved = !!state.checked[q.id];
      if (state.drillStatus === "solved" && !solved) return false;
      if (state.drillStatus === "unsolved" && solved) return false;
      return true;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state">${escapeHtml(dr.emptyState)}</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((q, idx) => {
        const solved = !!state.checked[q.id];
        const fb = state.drillFeedback[q.id];
        const hintOpen = !!state.drillHintOpen[q.id];
        const solOpen = !!state.drillSolOpen[q.id];
        const selectedOpt = state.drillChoices[q.id] || "";

        const artifactHtml = q.artifact
          ? `
            <div class="terminal-block">
              <div class="terminal-head">
                <span>Artifact / Input</span>
                <button type="button" class="copy-btn" data-copy="${escapeHtml(q.artifact)}">${escapeHtml(s.copyBtn)}</button>
              </div>
              <pre><code>${escapeHtml(q.artifact)}</code></pre>
            </div>
          `
          : "";

        let interactionHtml = "";
        if (q.kind === "mcq") {
          interactionHtml = `
            <div class="mcq-grid">
              ${q.options
                .map((opt) => {
                  let cls = "mcq-option";
                  if (selectedOpt === opt.key) cls += " is-selected";
                  if (fb && selectedOpt === opt.key) cls += fb === "ok" ? " is-correct" : " is-wrong";
                  if (solved && opt.key === q.correctOption) cls += " is-correct";
                  return `
                    <button type="button" class="${cls}" data-mcq-q="${escapeHtml(q.id)}" data-mcq-opt="${escapeHtml(opt.key)}">
                      <span class="mcq-key">${escapeHtml(opt.key)}</span>
                      <span>${formatInlineCode(escapeHtml(t(opt.text)))}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `;
        } else {
          const val = selectedOpt || (solved ? q.acceptedAnswers[0] : "");
          interactionHtml = `
            <div class="drill-input-row">
              <input
                type="text"
                class="drill-input"
                id="input-${escapeHtml(q.id)}"
                data-drill-input="${escapeHtml(q.id)}"
                placeholder="${escapeHtml(q.placeholder || "")}"
                value="${escapeHtml(val)}"
                autocomplete="off"
              />
              <button type="button" class="btn btn-primary" data-drill-verify="${escapeHtml(q.id)}">${escapeHtml(dr.btnCheck)}</button>
            </div>
          `;
        }

        const feedbackHtml =
          fb === "ok"
            ? `<div class="drill-feedback ok">${escapeHtml(dr.feedbackCorrect)}</div>`
            : fb === "err"
              ? `<div class="drill-feedback err">${escapeHtml(dr.feedbackWrong)}</div>`
              : fb === "empty"
                ? `<div class="drill-feedback err">${escapeHtml(dr.feedbackEmpty)}</div>`
                : "";

        const hintHtml = hintOpen
          ? `<div class="drill-drawer"><div><strong>Hint:</strong> ${formatInlineCode(escapeHtml(t(q.hint)))}</div></div>`
          : "";

        const solHtml = solOpen
          ? `
            <div class="drill-drawer">
              <div><strong>${escapeHtml(q.kind === "mcq" ? `${q.correctOption}` : q.acceptedAnswers[0])}</strong> — ${formatInlineCode(escapeHtml(t(q.explanation)))}</div>
              <div class="terminal-block">
                <div class="terminal-head">
                  <span>${escapeHtml(dr.solverLabel)}</span>
                  <button type="button" class="copy-btn" data-copy="${escapeHtml(q.solverCmd)}">${escapeHtml(s.copyCmdBtn)}</button>
                </div>
                <pre><code>${escapeHtml(q.solverCmd)}</code></pre>
              </div>
            </div>
          `
          : "";

        const tierLabel = q.tier === "tier1" ? "Tier 1" : q.tier === "tier2" ? "Tier 2" : "Prereq";
        const kindLabel = q.kind === "mcq" ? dr.kindMcq : dr.kindInput;

        return `
          <article class="drill-card ${solved ? "is-solved" : ""}" id="drill-${escapeHtml(q.id)}">
            <div class="drill-head">
              <div class="drill-badges">
                <span class="code-pill">Q${String(idx + 1).padStart(2, "0")}</span>
                <span class="kw-chip">${escapeHtml(t(q.kpRef))}</span>
                <span class="kw-chip">${escapeHtml(tierLabel)}</span>
                <span class="kw-chip">${escapeHtml(kindLabel)}</span>
              </div>
              ${solved ? `<span class="drill-solved-pill">${escapeHtml(dr.badgeSolved)}</span>` : ""}
            </div>

            <h3 class="drill-title">${formatInlineCode(escapeHtml(t(q.title)))}</h3>
            <p class="drill-prompt">${formatInlineCode(escapeHtml(t(q.prompt)))}</p>
            ${artifactHtml}
            ${interactionHtml}
            ${feedbackHtml}

            <div class="drill-actions">
              ${
                q.kind === "mcq"
                  ? `<button type="button" class="btn btn-primary" data-drill-verify="${escapeHtml(q.id)}">${escapeHtml(dr.btnCheck)}</button>`
                  : ""
              }
              <button type="button" class="btn btn-ghost" data-drill-hint="${escapeHtml(q.id)}">
                ${escapeHtml(hintOpen ? dr.btnHideHint : dr.btnShowHint)}
              </button>
              <button type="button" class="btn btn-outline-teal" data-drill-sol="${escapeHtml(q.id)}">
                ${escapeHtml(solOpen ? dr.btnHideSol : dr.btnShowSol)}
              </button>
            </div>

            ${hintHtml}
            ${solHtml}
          </article>
        `;
      })
      .join("");
  }

  function verifyDrill(qid) {
    const P = window.ICOA_PRACTICE;
    if (!P) return;
    const q = P.questions.find((item) => item.id === qid);
    if (!q) return;

    let isCorrect = false;
    if (q.kind === "mcq") {
      const pick = state.drillChoices[qid];
      if (!pick) {
        state.drillFeedback[qid] = "empty";
        renderDrills();
        return;
      }
      isCorrect = pick === q.correctOption;
    } else {
      const inputEl = document.getElementById(`input-${qid}`);
      const raw = (inputEl ? inputEl.value : state.drillChoices[qid] || "").trim();
      state.drillChoices[qid] = raw;
      if (!raw) {
        state.drillFeedback[qid] = "empty";
        renderDrills();
        return;
      }
      const norm = raw.replace(/\s+/g, "").toLowerCase();
      isCorrect = q.acceptedAnswers.some((ans) => ans.replace(/\s+/g, "").toLowerCase() === norm);
    }

    if (isCorrect) {
      state.drillFeedback[qid] = "ok";
      state.checked[qid] = true;
      saveChecked();
      updateStats();
      showToast(ui().drills.feedbackCorrect);
    } else {
      state.drillFeedback[qid] = "err";
    }
    renderDrills();
  }

  /* ---------- Render View 4: 5 Free Official Demos + ICOA CLI Practice Guide ---------- */
  function renderCliDemos() {
    const P = window.ICOA_PRACTICE;
    const container = document.getElementById("cli-demos-container");
    if (!container || !P || !P.demos) return;
    const s = ui();

    container.innerHTML = P.demos
      .map((demo) => {
        const kps = (demo.knowledgePoints[state.lang] || demo.knowledgePoints.en || [])
          .map((item) => `<li>${formatInlineCode(escapeHtml(item))}</li>`)
          .join("");
        const steps = (demo.walkthrough[state.lang] || demo.walkthrough.en || [])
          .map((item) => `<li>${formatInlineCode(escapeHtml(item))}</li>`)
          .join("");
        const ctrls = (demo.controls || [])
          .map(
            (c) => `
            <div class="demo-ctrl-chip">
              <code>${escapeHtml(c.key)}</code>
              <span>${escapeHtml(t(c.desc))}</span>
            </div>
          `
          )
          .join("");
        const tags = (demo.domainTags || []).map((tg) => `<span class="kw-chip">${escapeHtml(tg)}</span>`).join("");

        return `
          <article class="demo-deep-card" id="${escapeHtml(demo.id)}">
            <div class="demo-deep-head">
              <div>
                <div class="drill-badges">
                  <span class="wsl-step-tag">${escapeHtml(demo.badge)}</span>
                  ${tags}
                </div>
                <h3>${escapeHtml(t(demo.title))}</h3>
                <p class="demo-deep-summary">${formatInlineCode(escapeHtml(t(demo.whatItIs)))}</p>
              </div>
              <span class="wsl-duration">${escapeHtml(s.estPrefix)}${escapeHtml(t(demo.duration))}</span>
            </div>

            <div class="cmd-inline">
              <code>$ ${escapeHtml(demo.command)}    # ${escapeHtml(s.cliDemoFollowUp)}: ${escapeHtml(demo.followUpCommand)}</code>
              <button type="button" class="copy-btn" data-copy="${escapeHtml(demo.command)}">${escapeHtml(s.copyCmdBtn)}</button>
            </div>

            <div class="demo-cols">
              <div class="demo-subbox">
                <h4>${escapeHtml(s.cliDemoKpHeading)}</h4>
                <ul>${kps}</ul>
              </div>
              <div class="demo-subbox">
                <h4>${escapeHtml(s.cliDemoStepsHeading)}</h4>
                <ol>${steps}</ol>
              </div>
            </div>

            <div>
              <div style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-dim);margin-bottom:7px;">${escapeHtml(s.cliDemoKeysHeading)}</div>
              <div class="demo-controls-grid">${ctrls}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Render View 2: ICOA CLI Practice Guide ---------- */
  function renderCliGuide() {
    const s = ui();
    const introEl = document.getElementById("cli-intro");
    const container = document.getElementById("cli-stages-container");
    if (introEl) introEl.textContent = t(DATA.cliGuide.intro);
    if (!container) return;

    container.innerHTML = DATA.cliGuide.stages
      .map((stage) => {
        const done = !!state.checked[stage.id];
        const cmdsHtml = stage.commands
          .map(
            (c) => `
            <div class="terminal-block">
              <div class="terminal-head">
                <span>${escapeHtml(t(c.caption))}</span>
                <button type="button" class="copy-btn" data-copy="${escapeHtml(c.code)}">${escapeHtml(s.copyCmdBtn)}</button>
              </div>
              <pre><code>${escapeHtml(c.code)}</code></pre>
            </div>
          `
          )
          .join("");

        const tipsArr = stage.tips[state.lang] || stage.tips.en || [];
        const tipsHtml = tipsArr.map((tip) => `<li>${formatInlineCode(escapeHtml(tip))}</li>`).join("");
        const anchorAttr = stage.idAnchor ? `id="${escapeHtml(stage.idAnchor)}"` : "";

        return `
          <article class="wsl-stage-card ${done ? "is-done" : ""}" ${anchorAttr} data-check-row="${escapeHtml(stage.id)}">
            <div class="wsl-stage-head">
              <div class="wsl-stage-left">
                <input
                  type="checkbox"
                  class="check-box"
                  id="chk-${escapeHtml(stage.id)}"
                  data-check-id="${escapeHtml(stage.id)}"
                  ${done ? "checked" : ""}
                />
                <span class="wsl-step-tag">${escapeHtml(stage.step)}</span>
                <div>
                  <label for="chk-${escapeHtml(stage.id)}" style="cursor:pointer;">
                    <h3>${escapeHtml(t(stage.title))}</h3>
                  </label>
                  <p class="wsl-objective">${escapeHtml(t(stage.objective))}</p>
                </div>
              </div>
              <span class="wsl-duration">${escapeHtml(s.estPrefix)}${escapeHtml(t(stage.duration))}</span>
            </div>

            <div class="wsl-cmd-list">${cmdsHtml}</div>
            <ul class="wsl-tips">${tipsHtml}</ul>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Render View 3: Platform Directory ---------- */
  function renderPlatforms() {
    const grid = document.getElementById("platforms-grid");
    if (!grid) return;

    const s = ui();
    const q = state.platformSearch.trim().toLowerCase();
    const filtered = DATA.platforms.filter((p) => {
      if (state.platformDomain !== "all" && !p.domains.includes(state.platformDomain)) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.summary.en,
        p.summary.zh,
        p.recommended.en,
        p.recommended.zh,
        p.tier.en,
        p.tier.zh,
        ...p.links.flatMap((l) => [l.label.en, l.label.zh])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">${escapeHtml(s.emptyPlatforms)}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const domainTags = p.domains
          .map((d) => `<span class="kw-chip">${escapeHtml(s.domainLabels[d] || d)}</span>`)
          .join("");
        const linksHtml = p.links
          .map((lk) => `<a class="link-chip" ${renderLinkAttrs(lk.url)}>${escapeHtml(t(lk.label))} ↗</a>`)
          .join("");

        return `
          <article class="platform-card">
            <div class="platform-head">
              <h3>${escapeHtml(p.name)}</h3>
              <div class="platform-badges">
                <span class="meta-badge free">${escapeHtml(t(p.cost))}</span>
                <span class="meta-badge">${escapeHtml(t(p.tier))}</span>
              </div>
            </div>
            <div class="tag-row" style="margin-top:0">${domainTags}</div>
            <p class="platform-summary">${escapeHtml(t(p.summary))}</p>
            <p class="platform-rec"><strong>${escapeHtml(s.platRecPrefix)}</strong>${formatInlineCode(escapeHtml(t(p.recommended)))}</p>
            <div class="platform-links-wrap">${linksHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Render View 4: Readiness & Strategy ---------- */
  function renderReadinessAndStrategy() {
    const s = ui();
    const grid = document.getElementById("readiness-grid");
    if (grid) {
      grid.innerHTML = DATA.readinessChecks
        .map((item) => {
          const done = !!state.checked[item.id];
          const suffix = item.actionLink.url.startsWith("#") ? "" : " ↗";
          return `
            <article class="ready-card ${done ? "is-done" : ""}" data-check-row="${escapeHtml(item.id)}">
              <input
                type="checkbox"
                class="check-box"
                id="chk-${escapeHtml(item.id)}"
                data-check-id="${escapeHtml(item.id)}"
                ${done ? "checked" : ""}
              />
              <div class="check-body">
                <div class="ready-top">
                  <span class="code-pill">${escapeHtml(item.code)}</span>
                  <span class="kw-chip">${escapeHtml(t(item.domainLabel))}</span>
                </div>
                <label for="chk-${escapeHtml(item.id)}" style="cursor:pointer;">
                  <h3>${escapeHtml(t(item.title))}</h3>
                </label>
                <p>${escapeHtml(t(item.criteria))}</p>
                <div class="ready-foot">
                  <span class="verify-pill">${escapeHtml(item.verifyCmd)}</span>
                  <a class="link-chip" ${renderLinkAttrs(item.actionLink.url)}>${escapeHtml(t(item.actionLink.label))}${suffix}</a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    const stratGrid = document.getElementById("strategy-grid");
    if (stratGrid) {
      const wp = DATA.strategyNotes.webPwnNote;
      const ex = DATA.strategyNotes.examRules;
      const phasesHtml = ex.phases
        .map(
          (ph) => `
          <div class="phase-item">
            <div class="phase-item-head">
              <span class="phase-tag">${escapeHtml(t(ph.phase))}</span>
              <strong>${escapeHtml(t(ph.name))}</strong>
            </div>
            <p>${formatInlineCode(escapeHtml(t(ph.detail)))}</p>
          </div>
        `
        )
        .join("");

      stratGrid.innerHTML = `
        <article class="strategy-card">
          <div>
            <span class="layer-tag">${escapeHtml(t(wp.badge))}</span>
            <h3>${escapeHtml(t(wp.title))}</h3>
          </div>
          <p>${escapeHtml(t(wp.body))}</p>
          <p>${formatInlineCode(escapeHtml(t(wp.fallbackTip)))}</p>
          <div class="cmd-inline">
            <code>${escapeHtml(wp.fallbackCmd)}</code>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(wp.fallbackCmd)}">${escapeHtml(s.copyBtn)}</button>
          </div>
          <div class="link-row">
            <a class="link-chip" ${renderLinkAttrs(wp.watchLink.url)}>${escapeHtml(t(wp.watchLink.label))} ↗</a>
          </div>
        </article>

        <article class="strategy-card">
          <div>
            <span class="layer-tag">${escapeHtml(t(ex.badge))}</span>
            <h3>${escapeHtml(t(ex.title))}</h3>
          </div>
          <div class="phase-list">${phasesHtml}</div>
        </article>
      `;
    }
  }

  /* ---------- Progress Meters ---------- */
  function updateStats() {
    const s = ui();
    const preIds = DATA.prerequisites.flatMap((p) => p.points.map((x) => x.id));
    const t1Ids = DATA.domains.flatMap((d) => d.tier1.map((x) => x.id));
    const t2Ids = DATA.domains.flatMap((d) => d.tier2.map((x) => x.id));
    const readyIds = DATA.readinessChecks.map((r) => r.id);
    const drillIds = window.ICOA_PRACTICE ? window.ICOA_PRACTICE.questions.map((q) => q.id) : [];

    const countDone = (ids) => ids.filter((id) => state.checked[id]).length;

    const preDone = countDone(preIds);
    const t1Done = countDone(t1Ids);
    const t2Done = countDone(t2Ids);
    const readyDone = countDone(readyIds);
    const drillsDone = countDone(drillIds);

    const setMeter = (textId, barId, done, total) => {
      const pct = total ? Math.round((done / total) * 100) : 0;
      const tEl = document.getElementById(textId);
      const bEl = document.getElementById(barId);
      if (tEl) tEl.textContent = `${done} / ${total} (${pct}%)`;
      if (bEl) bEl.style.width = `${pct}%`;
      return pct;
    };

    const t1Pct = setMeter("stat-t1-text", "stat-t1-bar", t1Done, t1Ids.length);
    setMeter("stat-pre-text", "stat-pre-bar", preDone, preIds.length);
    setMeter("stat-t2-text", "stat-t2-bar", t2Done, t2Ids.length);
    setMeter("stat-ready-text", "stat-ready-bar", readyDone, readyIds.length);
    setMeter("stat-drills-text", "stat-drills-bar", drillsDone, drillIds.length);

    const drillsBig = document.getElementById("drills-score-big");
    if (drillsBig) drillsBig.textContent = `${drillsDone} / ${drillIds.length}`;

    const navT1 = document.getElementById("nav-t1-pct");
    if (navT1) navT1.textContent = `${t1Pct}%`;

    const readyBig = document.getElementById("readiness-score-big");
    const readyCap = document.getElementById("readiness-caption");
    if (readyBig) readyBig.textContent = `${readyDone} / ${readyIds.length}`;
    if (readyCap) {
      readyCap.textContent =
        readyDone === readyIds.length
          ? s.readyStatusDone
          : readyDone >= 4
            ? s.readyStatusNear
            : s.readyStatusWork;
    }

    DATA.domains.forEach((dom) => {
      const t1El = document.querySelector(`[data-dom-t1="${dom.id}"]`);
      const t2El = document.querySelector(`[data-dom-t2="${dom.id}"]`);
      if (t1El) t1El.textContent = `${dom.tier1.filter((kp) => state.checked[kp.id]).length}/${dom.tier1.length}`;
      if (t2El) t2El.textContent = `${dom.tier2.filter((kp) => state.checked[kp.id]).length}/${dom.tier2.length}`;
    });
  }

  /* ---------- Exam Triage Timer ---------- */
  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function syncTimerButtonLabel() {
    const startBtn = document.getElementById("timer-start-pause");
    if (!startBtn) return;
    const s = ui();
    if (state.timerPhase === "running") startBtn.textContent = s.timerPause;
    else if (state.timerPhase === "paused") startBtn.textContent = s.timerResume;
    else if (state.timerPhase === "finished") startBtn.textContent = s.timerRestart;
    else startBtn.textContent = s.timerStart;
  }

  function updateTimerDisplay() {
    const el = document.getElementById("timer-display");
    if (!el) return;
    el.textContent = formatTimer(state.timerSeconds);
    el.classList.toggle("is-finished", state.timerSeconds === 0);
  }

  function initTimer() {
    const startBtn = document.getElementById("timer-start-pause");
    const resetBtn = document.getElementById("timer-reset");
    const presets = document.querySelectorAll(".timer-preset");

    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        state.timerPhase = "idle";
        state.timerPresetMinutes = Number(btn.dataset.minutes) || 25;
        state.timerSeconds = state.timerPresetMinutes * 60;
        presets.forEach((b) => b.classList.toggle("is-active", b === btn));
        syncTimerButtonLabel();
        updateTimerDisplay();
      });
    });

    if (startBtn) {
      startBtn.addEventListener("click", () => {
        if (state.timerInterval) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
          state.timerPhase = "paused";
          syncTimerButtonLabel();
          return;
        }
        if (state.timerSeconds === 0) {
          state.timerSeconds = state.timerPresetMinutes * 60;
        }
        state.timerPhase = "running";
        syncTimerButtonLabel();
        state.timerInterval = setInterval(() => {
          if (state.timerSeconds > 0) {
            state.timerSeconds--;
            updateTimerDisplay();
          }
          if (state.timerSeconds === 0) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
            state.timerPhase = "finished";
            syncTimerButtonLabel();
            showToast(ui().timerFinishedToast);
          }
        }, 1000);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        state.timerPhase = "idle";
        state.timerSeconds = state.timerPresetMinutes * 60;
        syncTimerButtonLabel();
        updateTimerDisplay();
      });
    }

    updateTimerDisplay();
  }

  /* ---------- Export / Import / Reset ---------- */
  function initProgressTools() {
    const exportBtn = document.getElementById("btn-export-progress");
    const importInput = document.getElementById("input-import-progress");
    const resetBtn = document.getElementById("btn-reset-progress");

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const payload = {
          app: "icoa-2027-macau-training-guide",
          exportedAt: new Date().toISOString(),
          checked: state.checked
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "icoa-macau-progress.json";
        a.click();
        URL.revokeObjectURL(url);
        showToast(ui().toastExported);
      });
    }

    if (importInput) {
      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            const next = parsed && typeof parsed.checked === "object" ? parsed.checked : parsed;
            if (!next || typeof next !== "object") throw new Error("Invalid format");
            state.checked = next;
            saveChecked();
            renderAll();
            showToast(ui().toastImported);
          } catch {
            showToast(ui().toastImportFail);
          }
          importInput.value = "";
        };
        reader.readAsText(file);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!window.confirm(ui().confirmReset)) return;
        state.checked = {};
        saveChecked();
        renderAll();
        showToast(ui().toastReset);
      });
    }
  }

  /* ---------- Event Delegation & Filters ---------- */
  function bindEvents() {
    // Language switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang === "zh" ? "zh" : "en";
        if (nextLang === state.lang) return;
        state.lang = nextLang;
        saveLang();
        renderAll();
      });
    });

    // Top nav tabs
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    // Brand click
    document.querySelectorAll("[data-nav-view]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        switchView(el.dataset.navView);
      });
    });

    // CTA jump buttons
    document.querySelectorAll("[data-jump-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.dataset.jumpView, btn.dataset.jumpTarget);
      });
    });

    // Delegated clicks: copy buttons & internal anchors
    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.getAttribute("data-copy") || "", copyBtn);
        return;
      }

      const internalLink = e.target.closest("[data-internal-anchor]");
      if (internalLink) {
        e.preventDefault();
        handleInternalAnchor(internalLink.getAttribute("data-internal-anchor"));
        return;
      }

      // Open Practice Drills filtered to a specific module
      const openDrillMod = e.target.closest("[data-open-drills-mod]");
      if (openDrillMod) {
        const mod = openDrillMod.getAttribute("data-open-drills-mod") || "all";
        state.drillModule = mod;
        document
          .querySelectorAll("#drill-module-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p.dataset.dmod === mod));
        renderDrills();
        switchView("drills", "#drills-section");
        return;
      }

      // Drill MCQ option selection
      const mcqBtn = e.target.closest("[data-mcq-q]");
      if (mcqBtn) {
        const qid = mcqBtn.getAttribute("data-mcq-q");
        const opt = mcqBtn.getAttribute("data-mcq-opt");
        state.drillChoices[qid] = opt;
        delete state.drillFeedback[qid];
        renderDrills();
        return;
      }

      // Drill verify button
      const verifyBtn = e.target.closest("[data-drill-verify]");
      if (verifyBtn) {
        verifyDrill(verifyBtn.getAttribute("data-drill-verify"));
        return;
      }

      // Drill hint toggle
      const hintBtn = e.target.closest("[data-drill-hint]");
      if (hintBtn) {
        const qid = hintBtn.getAttribute("data-drill-hint");
        state.drillHintOpen[qid] = !state.drillHintOpen[qid];
        renderDrills();
        return;
      }

      // Drill solution toggle
      const solBtn = e.target.closest("[data-drill-sol]");
      if (solBtn) {
        const qid = solBtn.getAttribute("data-drill-sol");
        state.drillSolOpen[qid] = !state.drillSolOpen[qid];
        renderDrills();
      }
    });

    // Preserve text input values and allow Enter key to submit drill input
    document.addEventListener("input", (e) => {
      const inp = e.target.closest("[data-drill-input]");
      if (inp) {
        state.drillChoices[inp.getAttribute("data-drill-input")] = inp.value;
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const inp = e.target.closest("[data-drill-input]");
        if (inp) {
          e.preventDefault();
          verifyDrill(inp.getAttribute("data-drill-input"));
        }
      }
    });

    // Drill filter pills
    document.querySelectorAll("#drill-module-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.drillModule = pill.dataset.dmod || "all";
        document
          .querySelectorAll("#drill-module-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p === pill));
        renderDrills();
      });
    });

    document.querySelectorAll("#drill-status-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.drillStatus = pill.dataset.dstat || "all";
        document
          .querySelectorAll("#drill-status-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p === pill));
        renderDrills();
      });
    });

    // Delegated checkbox toggling
    document.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-check-id]");
      if (!cb) return;
      const id = cb.getAttribute("data-check-id");
      if (cb.checked) {
        state.checked[id] = true;
      } else {
        delete state.checked[id];
      }
      saveChecked();
      updateStats();

      const row = cb.closest("[data-check-row]");
      if (row) row.classList.toggle("is-done", cb.checked);
      if (state.view === "roadmap" && (state.tierFilter === "todo" || state.tierFilter === "done")) {
        renderDomains();
      }
      if (window.ICOA_MINDMAP) {
        window.ICOA_MINDMAP.render(false);
      }
    });

    // Roadmap search & filters
    const searchInput = document.getElementById("roadmap-search");
    const clearSearch = document.getElementById("clear-roadmap-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        if (clearSearch) clearSearch.hidden = !state.searchQuery;
        renderDomains();
      });
    }
    if (clearSearch) {
      clearSearch.addEventListener("click", () => {
        state.searchQuery = "";
        if (searchInput) searchInput.value = "";
        clearSearch.hidden = true;
        renderDomains();
      });
    }

    document.querySelectorAll("#domain-filter-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.domainFilter = pill.dataset.domain || "all";
        document
          .querySelectorAll("#domain-filter-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p === pill));
        renderDomains();
      });
    });

    document.querySelectorAll("#tier-filter-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.tierFilter = pill.dataset.tier || "all";
        document
          .querySelectorAll("#tier-filter-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p === pill));
        renderDomains();
      });
    });

    const resetFilterBtn = document.getElementById("btn-clear-all-filters");
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener("click", () => {
        state.domainFilter = "all";
        state.tierFilter = "all";
        state.searchQuery = "";
        if (searchInput) searchInput.value = "";
        if (clearSearch) clearSearch.hidden = true;
        document
          .querySelectorAll("#domain-filter-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p.dataset.domain === "all"));
        document
          .querySelectorAll("#tier-filter-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p.dataset.tier === "all"));
        renderDomains();
      });
    }

    // Platform search & domain filter
    const platSearch = document.getElementById("platform-search");
    if (platSearch) {
      platSearch.addEventListener("input", () => {
        state.platformSearch = platSearch.value;
        renderPlatforms();
      });
    }

    document.querySelectorAll("#platform-domain-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.platformDomain = pill.dataset.pdomain || "all";
        document
          .querySelectorAll("#platform-domain-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p === pill));
        renderPlatforms();
      });
    });
  }

  function renderAll() {
    applyStaticI18n();
    renderPrerequisites();
    renderDomains();
    renderDrills();
    renderCliDemos();
    renderCliGuide();
    renderPlatforms();
    renderReadinessAndStrategy();
    updateStats();
    if (window.ICOA_MINDMAP) {
      window.ICOA_MINDMAP.render(state.view === "mindmap");
    }
  }

  function initMindMap() {
    if (!window.ICOA_MINDMAP) return;
    window.ICOA_MINDMAP.init({
      t,
      ui,
      getLang: () => state.lang,
      getChecked: () => state.checked,
      showToast,
      toggleCheck: (id) => {
        if (state.checked[id]) delete state.checked[id];
        else state.checked[id] = true;
        saveChecked();
        renderPrerequisites();
        renderDomains();
        renderReadinessAndStrategy();
        updateStats();
        window.ICOA_MINDMAP.render(false);
      },
      jumpToRoadmapDomain: (domainId) => {
        if (domainId === "prereq") {
          switchView("roadmap", "#prerequisites-section");
          return;
        }
        state.domainFilter = domainId;
        document
          .querySelectorAll("#domain-filter-pills .pill")
          .forEach((p) => p.classList.toggle("is-active", p.dataset.domain === domainId));
        renderDomains();
        switchView("roadmap", `#domain-${domainId}`);
      }
    });
  }

  function init() {
    initTheme();
    renderAll();
    initMindMap();
    bindEvents();
    initTimer();
    initProgressTools();

    if (window.location.hash) {
      handleInternalAnchor(window.location.hash);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
