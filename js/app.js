(function () {
  "use strict";

  const DATA = window.ICOA_DATA;
  if (!DATA) {
    console.error("ICOA_DATA failed to load.");
    return;
  }

  const STORAGE_KEY = "icoa_macau_2027_progress_v1";
  const THEME_KEY = "icoa_macau_2027_theme";

  const state = {
    view: "roadmap",
    checked: loadChecked(),
    domainFilter: "all",
    tierFilter: "all",
    searchQuery: "",
    platformDomain: "all",
    platformSearch: "",
    timerSeconds: 25 * 60,
    timerPresetMinutes: 25,
    timerInterval: null
  };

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

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function copyText(text, btnEl) {
    const onSuccess = () => {
      if (btnEl) {
        const orig = btnEl.textContent;
        btnEl.textContent = "已複製 ✓";
        btnEl.classList.add("copied");
        setTimeout(() => {
          btnEl.textContent = orig;
          btnEl.classList.remove("copied");
        }, 1400);
      }
      showToast("指令已複製到剪貼簿");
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
      showToast("複製失敗，請手動選取指令");
    }
    document.body.removeChild(ta);
  }

  function renderLinkAttrs(url) {
    if (url.startsWith("#")) {
      return `href="${escapeHtml(url)}" data-internal-anchor="${escapeHtml(url)}"`;
    }
    return `href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"`;
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      saved = null;
    }
    const theme = saved === "light" ? "light" : "dark";
    applyTheme(theme);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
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
    const valid = ["roadmap", "wsl", "platforms", "readiness"];
    const targetView = valid.includes(viewName) ? viewName : "roadmap";
    state.view = targetView;

    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `view-${targetView}`);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.view === targetView);
    });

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
    if (hash === "#wsl-lab" || hash === "#wsl-ai-discipline") {
      switchView("wsl", hash);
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

    container.innerHTML = DATA.prerequisites
      .map((pre) => {
        const pointsHtml = pre.points
          .map((pt) => {
            const done = !!state.checked[pt.id];
            const tagsHtml = pt.tags.map((t) => `<span class="kw-chip">${escapeHtml(t)}</span>`).join("");
            const linksHtml = pt.links
              .map((lk) => {
                const suffix = lk.url.startsWith("#") ? "" : " ↗";
                const cls = lk.kind === "doc" ? "link-chip kind-doc" : "link-chip";
                return `<a class="${cls}" ${renderLinkAttrs(lk.url)}>${escapeHtml(lk.label)}${suffix}</a>`;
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
                  <label class="check-title" for="chk-${escapeHtml(pt.id)}">${escapeHtml(pt.text)}</label>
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
              <h3>${escapeHtml(pre.title)}</h3>
            </div>
            <p class="prereq-summary">${escapeHtml(pre.summary)}</p>
            <div class="prereq-list">${pointsHtml}</div>
            <div class="cmd-inline">
              <code>${escapeHtml(pre.quickCommand)}</code>
              <button type="button" class="copy-btn" data-copy="${escapeHtml(pre.quickCommand)}">複製</button>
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
      kp.title,
      kp.detail,
      ...(kp.keywords || []),
      ...(kp.links || []).map((l) => l.label)
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  }

  function renderDomains() {
    const container = document.getElementById("domains-container");
    const emptyEl = document.getElementById("roadmap-empty");
    if (!container) return;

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
                `<a class="path-link" ${renderLinkAttrs(item.url)}>${escapeHtml(item.label)}${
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
                    `<a class="platform-jump" ${renderLinkAttrs(lk.url)}>${escapeHtml(lk.label)}${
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
                    <label class="kp-title" for="chk-${escapeHtml(kp.id)}">${escapeHtml(kp.title)}</label>
                    <p class="kp-detail">${escapeHtml(kp.detail)}</p>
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
                <span>${escapeHtml(c.label)}</span>
                <button type="button" class="copy-btn" data-copy="${escapeHtml(c.cmd)}">複製</button>
              </div>
              <pre><code>${escapeHtml(c.cmd)}</code></pre>
            </div>
          `
          )
          .join("");

        return `
          <article class="domain-card" id="domain-${escapeHtml(domain.id)}" data-accent="${escapeHtml(domain.accent)}">
            <div class="domain-header">
              <div class="domain-title-wrap">
                <span class="domain-num">${escapeHtml(domain.number)}</span>
                <div>
                  <h3>${escapeHtml(domain.name)} <span class="domain-zh">${escapeHtml(domain.zhName)}</span></h3>
                  <p class="domain-goal"><strong>核心目標：</strong>${escapeHtml(domain.goal)}</p>
                </div>
              </div>
              <div class="domain-progress-badges">
                <span class="dom-stat">Tier 1 <strong data-dom-t1="${escapeHtml(domain.id)}">${t1Done}/${domain.tier1.length}</strong></span>
                <span class="dom-stat">Tier 2 <strong data-dom-t2="${escapeHtml(domain.id)}">${t2Done}/${domain.tier2.length}</strong></span>
              </div>
            </div>

            <div class="path-strip">
              <div class="path-line">
                <span class="path-label t1">Tier 1 推薦刷題線</span>
                ${renderPathLinks(domain.tier1Path)}
              </div>
              <div class="path-line">
                <span class="path-label t2">Tier 2 進階拔高線</span>
                ${renderPathLinks(domain.tier2Path)}
              </div>
            </div>

            <div class="domain-body">
              ${
                t1Filtered.length
                  ? `
                <div class="tier-block">
                  <div class="tier-block-head">
                    <span class="tier-pill tier1">★ Tier 1：廣度保底（必過）</span>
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
                    <span class="tier-pill tier2">⚡ Tier 2：拔高拉分（選攻）</span>
                  </div>
                  <div class="kp-list">${renderKpRows(t2Filtered)}</div>
                </div>
              `
                  : ""
              }

              <details class="cheatsheet-details">
                <summary>展開 ${escapeHtml(domain.name)} 純 CLI / Python 速查指令（${domain.cheatsheet.length} 條）</summary>
                <div class="cheatsheet-grid">${cheatsHtml}</div>
              </details>
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = cardsHtml;
    if (emptyEl) emptyEl.hidden = visibleCount > 0;
  }

  /* ---------- Render View 2: WSL ICOA CLI Lab ---------- */
  function renderWslGuide() {
    const introEl = document.getElementById("wsl-intro");
    const container = document.getElementById("wsl-stages-container");
    if (introEl) introEl.textContent = DATA.wslGuide.intro;
    if (!container) return;

    container.innerHTML = DATA.wslGuide.stages
      .map((stage) => {
        const done = !!state.checked[stage.id];
        const cmdsHtml = stage.commands
          .map(
            (c) => `
            <div class="terminal-block">
              <div class="terminal-head">
                <span>${escapeHtml(c.caption)}</span>
                <button type="button" class="copy-btn" data-copy="${escapeHtml(c.code)}">複製指令</button>
              </div>
              <pre><code>${escapeHtml(c.code)}</code></pre>
            </div>
          `
          )
          .join("");

        const tipsHtml = stage.tips
          .map((t) => `<li>${formatInlineCode(escapeHtml(t))}</li>`)
          .join("");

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
                    <h3>${escapeHtml(stage.title)}</h3>
                  </label>
                  <p class="wsl-objective">${escapeHtml(stage.objective)}</p>
                </div>
              </div>
              <span class="wsl-duration">預計 ${escapeHtml(stage.duration)}</span>
            </div>

            <div class="wsl-cmd-list">${cmdsHtml}</div>
            <ul class="wsl-tips">${tipsHtml}</ul>
          </article>
        `;
      })
      .join("");
  }

  function formatInlineCode(escapedStr) {
    return escapedStr.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  /* ---------- Render View 3: Platform Directory ---------- */
  const DOMAIN_LABELS = {
    prereq: "官方 / CLI",
    crypto: "Cryptography",
    forensics: "Forensics",
    reverse: "Reverse",
    ctf4ai: "CTF4AI",
    ctf4eai: "CTF4EAI"
  };

  function renderPlatforms() {
    const grid = document.getElementById("platforms-grid");
    if (!grid) return;

    const q = state.platformSearch.trim().toLowerCase();
    const filtered = DATA.platforms.filter((p) => {
      if (state.platformDomain !== "all" && !p.domains.includes(state.platformDomain)) return false;
      if (!q) return true;
      const hay = [p.name, p.summary, p.recommended, p.tier, ...p.links.map((l) => l.label)].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">搵唔到符合條件嘅練習平台。</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const domainTags = p.domains
          .map((d) => `<span class="kw-chip">${escapeHtml(DOMAIN_LABELS[d] || d)}</span>`)
          .join("");
        const linksHtml = p.links
          .map(
            (lk) =>
              `<a class="link-chip" ${renderLinkAttrs(lk.url)}>${escapeHtml(lk.label)} ↗</a>`
          )
          .join("");

        return `
          <article class="platform-card">
            <div class="platform-head">
              <h3>${escapeHtml(p.name)}</h3>
              <div class="platform-badges">
                <span class="meta-badge free">${escapeHtml(p.cost)}</span>
                <span class="meta-badge">${escapeHtml(p.tier)}</span>
              </div>
            </div>
            <div class="tag-row" style="margin-top:0">${domainTags}</div>
            <p class="platform-summary">${escapeHtml(p.summary)}</p>
            <p class="platform-rec"><strong>推薦刷法：</strong>${formatInlineCode(escapeHtml(p.recommended))}</p>
            <div class="platform-links-wrap">${linksHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Render View 4: Readiness & Strategy ---------- */
  function renderReadinessAndStrategy() {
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
                  <span class="kw-chip">${escapeHtml(item.domainLabel)}</span>
                </div>
                <label for="chk-${escapeHtml(item.id)}" style="cursor:pointer;">
                  <h3>${escapeHtml(item.title)}</h3>
                </label>
                <p>${escapeHtml(item.criteria)}</p>
                <div class="ready-foot">
                  <span class="verify-pill">${escapeHtml(item.verifyCmd)}</span>
                  <a class="link-chip" ${renderLinkAttrs(item.actionLink.url)}>${escapeHtml(item.actionLink.label)}${suffix}</a>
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
              <span class="phase-tag">${escapeHtml(ph.phase)}</span>
              <strong>${escapeHtml(ph.name)}</strong>
            </div>
            <p>${formatInlineCode(escapeHtml(ph.detail))}</p>
          </div>
        `
        )
        .join("");

      stratGrid.innerHTML = `
        <article class="strategy-card">
          <div>
            <span class="layer-tag">${escapeHtml(wp.badge)}</span>
            <h3>${escapeHtml(wp.title)}</h3>
          </div>
          <p>${escapeHtml(wp.body)}</p>
          <p>${formatInlineCode(escapeHtml(wp.fallbackTip))}</p>
          <div class="cmd-inline">
            <code>${escapeHtml(wp.fallbackCmd)}</code>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(wp.fallbackCmd)}">複製</button>
          </div>
          <div class="link-row">
            <a class="link-chip" ${renderLinkAttrs(wp.watchLink.url)}>${escapeHtml(wp.watchLink.label)} ↗</a>
          </div>
        </article>

        <article class="strategy-card">
          <div>
            <span class="layer-tag">${escapeHtml(ex.badge)}</span>
            <h3>${escapeHtml(ex.title)}</h3>
          </div>
          <div class="phase-list">${phasesHtml}</div>
        </article>
      `;
    }
  }

  /* ---------- Progress Meters ---------- */
  function updateStats() {
    const preIds = DATA.prerequisites.flatMap((p) => p.points.map((x) => x.id));
    const t1Ids = DATA.domains.flatMap((d) => d.tier1.map((x) => x.id));
    const t2Ids = DATA.domains.flatMap((d) => d.tier2.map((x) => x.id));
    const readyIds = DATA.readinessChecks.map((r) => r.id);

    const countDone = (ids) => ids.filter((id) => state.checked[id]).length;

    const preDone = countDone(preIds);
    const t1Done = countDone(t1Ids);
    const t2Done = countDone(t2Ids);
    const readyDone = countDone(readyIds);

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

    const navT1 = document.getElementById("nav-t1-pct");
    if (navT1) navT1.textContent = `${t1Pct}%`;

    const readyBig = document.getElementById("readiness-score-big");
    const readyCap = document.getElementById("readiness-caption");
    if (readyBig) readyBig.textContent = `${readyDone} / ${readyIds.length}`;
    if (readyCap) {
      readyCap.textContent =
        readyDone === readyIds.length
          ? "6/6 達標！具備澳門選拔出線底氣"
          : readyDone >= 4
            ? "接近過關，補齊剩餘弱項即可"
            : "先逐項打通 Tier 1 廣度保底線";
    }

    // Update per-domain Tier 1 / Tier 2 counters in place without resetting open drawers or focus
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
        state.timerPresetMinutes = Number(btn.dataset.minutes) || 25;
        state.timerSeconds = state.timerPresetMinutes * 60;
        presets.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (startBtn) startBtn.textContent = "開始倒數";
        updateTimerDisplay();
      });
    });

    if (startBtn) {
      startBtn.addEventListener("click", () => {
        if (state.timerInterval) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
          startBtn.textContent = "繼續倒數";
          return;
        }
        if (state.timerSeconds === 0) {
          state.timerSeconds = state.timerPresetMinutes * 60;
        }
        startBtn.textContent = "暫停";
        state.timerInterval = setInterval(() => {
          if (state.timerSeconds > 0) {
            state.timerSeconds--;
            updateTimerDisplay();
          }
          if (state.timerSeconds === 0) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
            startBtn.textContent = "重新開始";
            showToast("⏰ 時間到！如無實質新進展，即刻 icoa note 並切換下一題！");
          }
        }, 1000);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        state.timerSeconds = state.timerPresetMinutes * 60;
        if (startBtn) startBtn.textContent = "開始倒數";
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
        showToast("已匯出備賽進度 JSON");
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
            showToast("已成功匯入備賽進度");
          } catch {
            showToast("匯入失敗：JSON 格式不正確");
          }
          importInput.value = "";
        };
        reader.readAsText(file);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!window.confirm("確定要清空本機所有備賽勾選紀錄？")) return;
        state.checked = {};
        saveChecked();
        renderAll();
        showToast("已重設所有進度");
      });
    }
  }

  /* ---------- Event Delegation & Filters ---------- */
  function bindEvents() {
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
      }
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

      // Update row visual state immediately; only re-filter DOM if viewing todo/done filter
      const row = cb.closest("[data-check-row]");
      if (row) row.classList.toggle("is-done", cb.checked);
      if (state.view === "roadmap" && (state.tierFilter === "todo" || state.tierFilter === "done")) {
        renderDomains();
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
    const descEl = document.getElementById("hero-desc");
    if (descEl) descEl.textContent = DATA.meta.contextNote;
    renderPrerequisites();
    renderDomains();
    renderWslGuide();
    renderPlatforms();
    renderReadinessAndStrategy();
    updateStats();
  }

  function init() {
    initTheme();
    renderAll();
    bindEvents();
    initTimer();
    initProgressTools();

    if (window.location.hash) {
      handleInternalAnchor(window.location.hash);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
