(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const ACCENTS = {
    teal: { stroke: "#2dd4bf", strokeLight: "#0d9488", fillDark: "#0b2930", fillLight: "#e6faf7" },
    cyan: { stroke: "#22d3ee", strokeLight: "#0284c7", fillDark: "#0b2434", fillLight: "#e6f6fe" },
    amber: { stroke: "#f59e0b", strokeLight: "#d97706", fillDark: "#2b1f09", fillLight: "#fef6e6" },
    emerald: { stroke: "#10b981", strokeLight: "#059669", fillDark: "#09291e", fillLight: "#e7f9f2" },
    violet: { stroke: "#a855f7", strokeLight: "#7c3aed", fillDark: "#211234", fillLight: "#f4ecff" },
    rose: { stroke: "#f43f5e", strokeLight: "#e11d48", fillDark: "#2f0e19", fillLight: "#feecef" },
    sky: { stroke: "#38bdf8", strokeLight: "#0284c7", fillDark: "#0b2338", fillLight: "#e8f6ff" }
  };

  const mm = {
    api: null,
    layout: "bilateral", // "bilateral" | "tree"
    collapsed: new Set(),
    selectedId: null,
    searchQuery: "",
    matchedIds: new Set(),
    tx: 0,
    ty: 0,
    scale: 1,
    bounds: { minX: 0, minY: 0, maxX: 1200, maxY: 700, width: 1200, height: 700 },
    nodesById: new Map(),
    isDragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragStartY: 0,
    dragOriginTx: 0,
    dragOriginTy: 0,
    initialized: false
  };

  /* ---------- Text Metrics & Truncation ---------- */
  function charUnits(ch) {
    const code = ch.charCodeAt(0);
    if (code > 0x2e80) return 1.05; // CJK / fullwidth
    if ("ilI1.,:;|!'` ".includes(ch)) return 0.34;
    if ("MW@#%&ABCDEFGHIJKLMNOPQRSTUVWXYZ".includes(ch)) return 0.68;
    return 0.56;
  }

  function measureText(text, fontSize) {
    let units = 0;
    for (let i = 0; i < text.length; i++) units += charUnits(text[i]);
    return units * fontSize;
  }

  function truncateToWidth(text, maxPx, fontSize) {
    if (measureText(text, fontSize) <= maxPx) return text;
    const ellPx = measureText("…", fontSize);
    let acc = 0;
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const w = charUnits(text[i]) * fontSize;
      if (acc + w + ellPx > maxPx) break;
      acc += w;
      out += text[i];
    }
    return out.trimEnd() + "…";
  }

  function splitTitleAndSub(fullTitle, fallbackKeywords) {
    const m = fullTitle.match(/^([^（(]+?)\s*[（(](.+)[）)]$/);
    if (m) {
      return { main: m[1].trim(), sub: m[2].trim() };
    }
    const sub = fallbackKeywords && fallbackKeywords.length ? fallbackKeywords.slice(0, 4).join(" · ") : "";
    return { main: fullTitle.trim(), sub };
  }

  function t(val) {
    return mm.api.t(val);
  }

  function ui() {
    return mm.api.ui();
  }

  function isLight() {
    return document.documentElement.getAttribute("data-theme") === "light";
  }

  function accentColor(key) {
    const a = ACCENTS[key] || ACCENTS.teal;
    return isLight() ? a.strokeLight : a.stroke;
  }

  function accentFill(key) {
    const a = ACCENTS[key] || ACCENTS.teal;
    return isLight() ? a.fillLight : a.fillDark;
  }

  /* ---------- Build Mind Map Tree from ICOA_DATA ---------- */
  function buildTree() {
    const DATA = window.ICOA_DATA;
    const checked = mm.api.getChecked();
    const strings = ui().mindmap;
    const lang = mm.api.getLang();

    const prereqNode = {
      id: "mm-prereq",
      kind: "domain",
      side: "left",
      accent: "cyan",
      title: strings.prereqBranch,
      sub: "CLI · Python · AI",
      meta: {
        type: "prereq-root",
        goal: ui().layer1Lead,
        links: [
          { label: { en: "ICOA Official Platform", zh: "ICOA 官方平台" }, url: DATA.meta.officialUrl },
          { label: { en: "ICOA CLI Guide ↓", zh: "ICOA CLI 練習教學 ↓" }, url: "#icoa-cli-lab" }
        ]
      },
      children: DATA.prerequisites.map((pre) => ({
        id: `mm-${pre.id}`,
        kind: "tier",
        side: "left",
        accent: "cyan",
        title: `${pre.code} · ${t(pre.title)}`,
        sub: "",
        meta: {
          type: "prereq-group",
          goal: t(pre.summary),
          commands: [{ label: { en: "Quick Check Command", zh: "快速檢查指令" }, cmd: pre.quickCommand }],
          links: pre.points.flatMap((p) => p.links || [])
        },
        children: pre.points.map((pt) => {
          const split = splitTitleAndSub(t(pt.text), pt.tags);
          return {
            id: pt.id,
            checkId: pt.id,
            kind: "leaf",
            tier: "prereq",
            side: "left",
            accent: "cyan",
            title: split.main,
            sub: split.sub,
            done: !!checked[pt.id],
            linkCount: (pt.links || []).length,
            meta: {
              type: "prereq-point",
              fullTitle: t(pt.text),
              detail: t(pre.summary),
              keywords: pt.tags || [],
              links: pt.links || [],
              domainId: "prereq"
            },
            children: []
          };
        })
      }))
    };

    const domainNodes = DATA.domains.map((dom, idx) => {
      const side = idx < 2 ? "left" : "right"; // 00, 01, 02 on left; 03, 04, 05 on right
      const domLabel = lang === "zh" ? `${dom.number} ${dom.zhName}` : `${dom.number} ${dom.name}`;
      const domSub = lang === "zh" ? dom.name : dom.zhName;

      const makeTierBranch = (tierKey, items, pathLinks) => ({
        id: `mm-${dom.id}-${tierKey}`,
        kind: "tier",
        tier: tierKey,
        side,
        accent: dom.accent,
        title: tierKey === "tier1" ? strings.tier1Node : strings.tier2Node,
        sub: "",
        meta: {
          type: "tier",
          domainId: dom.id,
          domainName: domLabel,
          goal: t(dom.goal),
          links: pathLinks || []
        },
        children: items.map((kp) => {
          const split = splitTitleAndSub(t(kp.title), kp.keywords);
          return {
            id: kp.id,
            checkId: kp.id,
            kind: "leaf",
            tier: tierKey,
            side,
            accent: dom.accent,
            title: split.main,
            sub: split.sub,
            done: !!checked[kp.id],
            linkCount: (kp.links || []).length,
            meta: {
              type: "kp",
              domainId: dom.id,
              domainName: domLabel,
              tier: tierKey,
              fullTitle: t(kp.title),
              detail: t(kp.detail),
              keywords: kp.keywords || [],
              links: kp.links || []
            },
            children: []
          };
        })
      });

      return {
        id: `mm-dom-${dom.id}`,
        kind: "domain",
        side,
        accent: dom.accent,
        title: domLabel,
        sub: domSub,
        meta: {
          type: "domain",
          domainId: dom.id,
          goal: t(dom.goal),
          links: [...(dom.tier1Path || []), ...(dom.tier2Path || [])],
          commands: dom.cheatsheet || []
        },
        children: [
          makeTierBranch("tier1", dom.tier1, dom.tier1Path),
          makeTierBranch("tier2", dom.tier2, dom.tier2Path)
        ]
      };
    });

    const root = {
      id: "mm-root",
      kind: "root",
      side: "center",
      accent: "teal",
      title: strings.rootTitle,
      sub: strings.rootSub,
      meta: {
        type: "root",
        goal: ui().heroDesc,
        links: [
          { label: { en: "ICOA Official Platform", zh: "ICOA 官方平台" }, url: DATA.meta.officialUrl },
          { label: { en: "Macao Computer Society", zh: "澳門電腦學會（MCS）" }, url: DATA.meta.organizerUrl },
          { label: { en: "ICOA CLI Guide ↓", zh: "ICOA CLI 練習教學 ↓" }, url: "#icoa-cli-lab" }
        ]
      },
      children: [prereqNode, ...domainNodes]
    };

    // Recursively compute parent links, done/total counts, and search text
    mm.nodesById.clear();
    function finalize(node, parent) {
      node.parent = parent || null;
      mm.nodesById.set(node.id, node);
      if (node.kind === "leaf") {
        node.doneCount = node.done ? 1 : 0;
        node.totalCount = 1;
      } else {
        let d = 0;
        let tot = 0;
        node.children.forEach((ch) => {
          finalize(ch, node);
          d += ch.doneCount;
          tot += ch.totalCount;
        });
        node.doneCount = d;
        node.totalCount = tot;
      }
      const searchParts = [
        node.title,
        node.sub,
        node.meta && node.meta.fullTitle,
        node.meta && node.meta.detail,
        node.meta && node.meta.goal,
        ...((node.meta && node.meta.keywords) || []),
        ...((node.meta && node.meta.links) || []).map((l) => t(l.label))
      ].filter(Boolean);
      node.searchHaystack = searchParts.join(" ").toLowerCase();
    }
    finalize(root, null);

    return root;
  }

  /* ---------- Search Highlighting ---------- */
  function computeSearchMatches(root) {
    mm.matchedIds.clear();
    const q = mm.searchQuery.trim().toLowerCase();
    if (!q) return;

    function visit(node) {
      if (node.kind !== "root" && node.searchHaystack.includes(q)) {
        mm.matchedIds.add(node.id);
        // Auto-expand ancestors so matches are always visible
        let p = node.parent;
        while (p) {
          mm.collapsed.delete(p.id);
          p = p.parent;
        }
      }
      node.children.forEach(visit);
    }
    visit(root);
  }

  /* ---------- Tidy Mind Map Geometry ---------- */
  function sizeNode(node) {
    if (node.kind === "root") {
      node.titleFont = 15;
      node.subFont = 11;
      const w = Math.max(measureText(node.title, 15), measureText(node.sub, 11)) + 52;
      node.w = Math.max(210, Math.min(280, Math.ceil(w)));
      node.h = 64;
      node.displayTitle = truncateToWidth(node.title, node.w - 36, 15);
      node.displaySub = truncateToWidth(node.sub, node.w - 36, 11);
      return;
    }

    if (node.kind === "domain") {
      node.titleFont = 13.5;
      node.subFont = 10.5;
      const badgeW = 46;
      const rawW = Math.max(measureText(node.title, 13.5), measureText(node.sub, 10.5)) + badgeW + 34;
      node.w = Math.max(185, Math.min(265, Math.ceil(rawW)));
      node.h = 48;
      node.displayTitle = truncateToWidth(node.title, node.w - badgeW - 24, 13.5);
      node.displaySub = truncateToWidth(node.sub, node.w - badgeW - 24, 10.5);
      return;
    }

    if (node.kind === "tier") {
      node.titleFont = 12;
      const badgeW = 44;
      const rawW = measureText(node.title, 12) + badgeW + 28;
      node.w = Math.max(155, Math.min(255, Math.ceil(rawW)));
      node.h = 34;
      node.displayTitle = truncateToWidth(node.title, node.w - badgeW - 20, 12);
      node.displaySub = "";
      return;
    }

    // Leaf knowledge point card
    node.titleFont = 12;
    node.subFont = 10;
    const rightMetaW = 54; // check circle + link badge
    const maxW = 310;
    const innerMax = maxW - rightMetaW - 24;
    const wMain = Math.min(measureText(node.title, 12), innerMax);
    const wSub = node.sub ? Math.min(measureText(node.sub, 10), innerMax) : 0;
    node.w = Math.max(195, Math.min(maxW, Math.ceil(Math.max(wMain, wSub) + rightMetaW + 26)));
    node.h = node.sub ? 44 : 34;
    const avail = node.w - rightMetaW - 22;
    node.displayTitle = truncateToWidth(node.title, avail, 12);
    node.displaySub = node.sub ? truncateToWidth(node.sub, avail, 10) : "";
  }

  function visibleChildren(node) {
    if (!node.children || node.children.length === 0) return [];
    if (mm.collapsed.has(node.id)) return [];
    return node.children;
  }

  function computeSubtreeHeight(node, gapY) {
    sizeNode(node);
    const kids = visibleChildren(node);
    if (kids.length === 0) {
      node.subH = node.h;
      return node.subH;
    }
    const extraGap = node.kind === "root" ? gapY + 14 : node.kind === "domain" ? gapY + 6 : gapY;
    let sum = 0;
    kids.forEach((k, i) => {
      sum += computeSubtreeHeight(k, gapY);
      if (i > 0) sum += extraGap;
    });
    node.subH = Math.max(node.h, sum);
    return node.subH;
  }

  function layoutMindMap(root) {
    const gapY = 10;
    const gapXByKind = { root: 68, domain: 56, tier: 48 };
    const placedNodes = [];
    const edges = [];

    sizeNode(root);

    function placeSubtree(node, parent, dir, startY) {
      const kids = visibleChildren(node);
      const cy = startY + node.subH / 2;
      const gapX = gapXByKind[parent.kind] || 48;

      if (dir === 1) {
        node.x = parent.x + parent.w + gapX;
      } else {
        node.x = parent.x - gapX - node.w;
      }
      node.y = cy - node.h / 2;
      node.cy = cy;
      node.dir = dir;
      placedNodes.push(node);

      const x1 = dir === 1 ? parent.x + parent.w : parent.x;
      const y1 = parent.cy;
      const x2 = dir === 1 ? node.x : node.x + node.w;
      const y2 = node.cy;
      edges.push({ from: parent, to: node, x1, y1, x2, y2, accent: node.accent });

      if (kids.length > 0) {
        const extraGap = node.kind === "domain" ? gapY + 6 : gapY;
        const totalKidsH = kids.reduce((acc, k) => acc + k.subH, 0) + extraGap * (kids.length - 1);
        let curY = cy - totalKidsH / 2;
        kids.forEach((k) => {
          placeSubtree(k, node, dir, curY);
          curY += k.subH + extraGap;
        });
      }
    }

    if (mm.layout === "bilateral") {
      const leftBranches = visibleChildren(root).filter((c) => c.side === "left");
      const rightBranches = visibleChildren(root).filter((c) => c.side === "right");
      const branchGap = 24;

      const calcSideH = (arr) => {
        if (arr.length === 0) return 0;
        return arr.reduce((sum, n) => sum + computeSubtreeHeight(n, gapY), 0) + branchGap * (arr.length - 1);
      };

      const leftH = calcSideH(leftBranches);
      const rightH = calcSideH(rightBranches);

      root.x = -root.w / 2;
      root.y = -root.h / 2;
      root.cy = 0;
      root.dir = 0;
      placedNodes.push(root);

      let ly = -leftH / 2;
      leftBranches.forEach((b) => {
        placeSubtree(b, root, -1, ly);
        ly += b.subH + branchGap;
      });

      let ry = -rightH / 2;
      rightBranches.forEach((b) => {
        placeSubtree(b, root, 1, ry);
        ry += b.subH + branchGap;
      });
    } else {
      // Left-to-right tree layout
      const branches = visibleChildren(root);
      const branchGap = 22;
      const totalH =
        branches.length === 0
          ? root.h
          : branches.reduce((sum, n) => sum + computeSubtreeHeight(n, gapY), 0) + branchGap * (branches.length - 1);

      root.x = 0;
      root.y = -root.h / 2;
      root.cy = 0;
      root.dir = 1;
      placedNodes.push(root);

      let curY = -totalH / 2;
      branches.forEach((b) => {
        placeSubtree(b, root, 1, curY);
        curY += b.subH + branchGap;
      });
    }

    // Compute exact bounding box with clean padding
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    placedNodes.forEach((n) => {
      minX = Math.min(minX, n.x - 20);
      minY = Math.min(minY, n.y - 12);
      maxX = Math.max(maxX, n.x + n.w + 20);
      maxY = Math.max(maxY, n.y + n.h + 12);
    });
    const pad = 48;
    mm.bounds = {
      minX: minX - pad,
      minY: minY - pad,
      maxX: maxX + pad,
      maxY: maxY + pad,
      width: maxX - minX + pad * 2,
      height: maxY - minY + pad * 2
    };

    return { placedNodes, edges };
  }

  /* ---------- SVG Rendering ---------- */
  function el(tag, attrs, textContent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    }
    if (textContent !== undefined) node.textContent = textContent;
    return node;
  }

  function ancestorSet(nodeId) {
    const set = new Set();
    let cur = mm.nodesById.get(nodeId);
    while (cur) {
      set.add(cur.id);
      cur = cur.parent;
    }
    return set;
  }

  function renderSvg(shouldFit) {
    const svg = document.getElementById("mindmap-svg");
    if (!svg) return;

    const root = buildTree();
    computeSearchMatches(root);
    const { placedNodes, edges } = layoutMindMap(root);

    const activeAncestors = mm.selectedId ? ancestorSet(mm.selectedId) : new Set();
    const hasSearch = mm.searchQuery.trim().length > 0;
    const searchAncestors = new Set();
    if (hasSearch) {
      mm.matchedIds.forEach((id) => {
        ancestorSet(id).forEach((aid) => searchAncestors.add(aid));
      });
    }

    // Update match badge
    const matchBadge = document.getElementById("mm-search-count");
    if (matchBadge) {
      if (hasSearch) {
        matchBadge.textContent = ui().mindmap.matchesLabel(mm.matchedIds.size);
        matchBadge.hidden = false;
      } else {
        matchBadge.hidden = true;
      }
    }

    const light = isLight();
    const textPrimary = light ? "#0f172a" : "#f1f5f9";
    const textMuted = light ? "#475569" : "#94a3b8";
    const cardBg = light ? "#ffffff" : "#101a2b";
    const borderSubtle = light ? "rgba(15,23,42,0.16)" : "rgba(148,163,184,0.24)";
    const doneGreen = light ? "#059669" : "#10b981";

    svg.innerHTML = "";
    const viewportG = el("g", { id: "mm-viewport" });
    const edgesG = el("g", { class: "mm-edges" });
    const nodesG = el("g", { class: "mm-nodes" });

    // Render smooth cubic Bezier connectors
    edges.forEach((edge) => {
      const midX = (edge.x1 + edge.x2) / 2;
      const d = `M ${edge.x1} ${edge.y1} C ${midX} ${edge.y1}, ${midX} ${edge.y2}, ${edge.x2} ${edge.y2}`;
      const isHighlighted = activeAncestors.has(edge.to.id);
      const isDimmed = hasSearch && !searchAncestors.has(edge.to.id);
      const strokeW = edge.from.kind === "root" ? 2.6 : edge.from.kind === "domain" ? 2.0 : 1.5;

      edgesG.appendChild(
        el("path", {
          d,
          fill: "none",
          stroke: accentColor(edge.accent),
          "stroke-width": isHighlighted ? strokeW + 1.1 : strokeW,
          "stroke-opacity": isDimmed ? 0.14 : isHighlighted ? 0.95 : light ? 0.65 : 0.55,
          "stroke-linecap": "round"
        })
      );
    });

    // Render nodes
    placedNodes.forEach((node) => {
      const col = accentColor(node.accent);
      const softFill = accentFill(node.accent);
      const isSelected = mm.selectedId === node.id;
      const isMatch = mm.matchedIds.has(node.id);
      const isDimmed = hasSearch && !searchAncestors.has(node.id) && !isMatch;

      const g = el("g", {
        class: `mm-node mm-kind-${node.kind}${isSelected ? " is-selected" : ""}${isMatch ? " is-match" : ""}`,
        "data-mm-id": node.id,
        transform: `translate(${node.x}, ${node.y})`,
        opacity: isDimmed ? 0.24 : 1,
        style: "cursor: pointer;"
      });

      const rx = node.kind === "root" ? 16 : node.kind === "domain" ? 12 : node.kind === "tier" ? 10 : 9;
      let fill = cardBg;
      let stroke = borderSubtle;
      let strokeWidth = 1.25;

      if (node.kind === "root") {
        fill = light ? "#0f172a" : "#0b2a30";
        stroke = col;
        strokeWidth = 2.2;
      } else if (node.kind === "domain") {
        fill = softFill;
        stroke = col;
        strokeWidth = isSelected ? 2.4 : 1.7;
      } else if (node.kind === "tier") {
        fill = light ? "#ffffff" : "#132036";
        stroke = node.tier === "tier1" ? accentColor("teal") : node.tier === "tier2" ? accentColor("amber") : col;
        strokeWidth = isSelected ? 2.2 : 1.4;
      } else {
        // Leaf
        fill = node.done ? (light ? "#ecfdf5" : "#0b2620") : cardBg;
        stroke = node.done ? doneGreen : isSelected || isMatch ? col : borderSubtle;
        strokeWidth = isSelected || isMatch ? 2.2 : 1.2;
      }

      if (isSelected || isMatch) {
        g.appendChild(
          el("rect", {
            x: -3,
            y: -3,
            width: node.w + 6,
            height: node.h + 6,
            rx: rx + 2,
            fill: "none",
            stroke: isMatch ? "#f59e0b" : col,
            "stroke-width": 2,
            "stroke-opacity": 0.65
          })
        );
      }

      g.appendChild(
        el("rect", {
          width: node.w,
          height: node.h,
          rx,
          fill,
          stroke,
          "stroke-width": strokeWidth
        })
      );

      // Left color indicator bar on leaves
      if (node.kind === "leaf") {
        g.appendChild(
          el("rect", {
            x: 0,
            y: 6,
            width: 4,
            height: node.h - 12,
            rx: 2,
            fill: node.done ? doneGreen : col
          })
        );
      }

      // Labels
      if (node.kind === "root") {
        g.appendChild(
          el(
            "text",
            {
              x: node.w / 2,
              y: 27,
              "text-anchor": "middle",
              fill: "#f8fafc",
              "font-size": 15,
              "font-weight": 700,
              "font-family": "Space Grotesk, Noto Sans TC, sans-serif"
            },
            node.displayTitle
          )
        );
        const pct = node.totalCount ? Math.round((node.doneCount / node.totalCount) * 100) : 0;
        g.appendChild(
          el(
            "text",
            {
              x: node.w / 2,
              y: 46,
              "text-anchor": "middle",
              fill: "#5eead4",
              "font-size": 11,
              "font-weight": 600,
              "font-family": "JetBrains Mono, Noto Sans TC, monospace"
            },
            `${node.displaySub} · ${node.doneCount}/${node.totalCount} (${pct}%)`
          )
        );
      } else if (node.kind === "domain") {
        g.appendChild(
          el(
            "text",
            {
              x: 14,
              y: 21,
              fill: textPrimary,
              "font-size": 13.5,
              "font-weight": 700,
              "font-family": "Space Grotesk, Noto Sans TC, sans-serif"
            },
            node.displayTitle
          )
        );
        g.appendChild(
          el(
            "text",
            {
              x: 14,
              y: 37,
              fill: textMuted,
              "font-size": 10.5,
              "font-weight": 500,
              "font-family": "JetBrains Mono, Noto Sans TC, sans-serif"
            },
            node.displaySub
          )
        );
        // Progress pill on right
        g.appendChild(
          el("rect", {
            x: node.w - 48,
            y: 13,
            width: 38,
            height: 22,
            rx: 11,
            fill: light ? "rgba(15,23,42,0.08)" : "rgba(15,23,42,0.55)"
          })
        );
        g.appendChild(
          el(
            "text",
            {
              x: node.w - 29,
              y: 28,
              "text-anchor": "middle",
              fill: col,
              "font-size": 10.5,
              "font-weight": 700,
              "font-family": "JetBrains Mono, monospace"
            },
            `${node.doneCount}/${node.totalCount}`
          )
        );
      } else if (node.kind === "tier") {
        g.appendChild(
          el(
            "text",
            {
              x: 12,
              y: 21,
              fill: textPrimary,
              "font-size": 12,
              "font-weight": 700,
              "font-family": "Noto Sans TC, Space Grotesk, sans-serif"
            },
            node.displayTitle
          )
        );
        g.appendChild(
          el(
            "text",
            {
              x: node.w - 12,
              y: 21,
              "text-anchor": "end",
              fill: node.tier === "tier2" ? accentColor("amber") : col,
              "font-size": 10.5,
              "font-weight": 700,
              "font-family": "JetBrains Mono, monospace"
            },
            `${node.doneCount}/${node.totalCount}`
          )
        );
      } else {
        // Leaf
        const titleY = node.displaySub ? 18 : 21;
        g.appendChild(
          el(
            "text",
            {
              x: 13,
              y: titleY,
              fill: textPrimary,
              "font-size": 12,
              "font-weight": 600,
              "font-family": "Noto Sans TC, Space Grotesk, sans-serif"
            },
            node.displayTitle
          )
        );
        if (node.displaySub) {
          g.appendChild(
            el(
              "text",
              {
                x: 13,
                y: 34,
                fill: textMuted,
                "font-size": 10,
                "font-family": "JetBrains Mono, Noto Sans TC, sans-serif"
              },
              node.displaySub
            )
          );
        }

        // Practice link count badge
        if (node.linkCount > 0) {
          g.appendChild(
            el(
              "text",
              {
                x: node.w - 30,
                y: node.h / 2 + 4,
                "text-anchor": "end",
                fill: col,
                "font-size": 10,
                "font-weight": 700,
                "font-family": "JetBrains Mono, monospace"
              },
              `${node.linkCount}↗`
            )
          );
        }

        // Completion check circle (transparent fill + generous hit area so unchecked circles are easily clickable)
        const cx = node.w - 15;
        const cy = node.h / 2;
        const checkG = el("g", {
          "data-mm-check": node.checkId,
          style: "cursor: pointer;"
        });
        checkG.appendChild(
          el("circle", {
            cx,
            cy,
            r: 12,
            fill: "transparent",
            "pointer-events": "all"
          })
        );
        checkG.appendChild(
          el("circle", {
            cx,
            cy,
            r: 7.5,
            fill: node.done ? doneGreen : "transparent",
            stroke: node.done ? doneGreen : borderSubtle,
            "stroke-width": 1.5,
            "pointer-events": "none"
          })
        );
        if (node.done) {
          checkG.appendChild(
            el("path", {
              d: `M ${cx - 3.2} ${cy} L ${cx - 0.8} ${cy + 2.6} L ${cx + 3.6} ${cy - 2.6}`,
              fill: "none",
              stroke: "#ffffff",
              "stroke-width": 1.8,
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "pointer-events": "none"
            })
          );
        }
        g.appendChild(checkG);
      }

      // Collapse / Expand pill button on outer edge of branch nodes
      if (node.kind !== "root" && node.children.length > 0) {
        const isCollapsed = mm.collapsed.has(node.id);
        const btnX = node.dir === -1 ? -11 : node.w + 11;
        const btnY = node.h / 2;
        const toggleG = el("g", {
          class: "mm-toggle",
          "data-mm-toggle": node.id,
          transform: `translate(${btnX}, ${btnY})`,
          style: "cursor: pointer;"
        });
        toggleG.appendChild(
          el("circle", {
            r: 14,
            fill: "transparent",
            "pointer-events": "all"
          })
        );
        toggleG.appendChild(
          el("circle", {
            r: 9,
            fill: isCollapsed ? col : cardBg,
            stroke: col,
            "stroke-width": 1.5,
            "pointer-events": "none"
          })
        );
        toggleG.appendChild(
          el(
            "text",
            {
              x: 0,
              y: 3.5,
              "text-anchor": "middle",
              fill: isCollapsed ? "#042022" : col,
              "font-size": 10.5,
              "font-weight": 800,
              "font-family": "JetBrains Mono, monospace",
              "pointer-events": "none"
            },
            isCollapsed ? `+${node.children.length}` : "−"
          )
        );
        g.appendChild(toggleG);
      }

      nodesG.appendChild(g);
    });

    viewportG.appendChild(edgesG);
    viewportG.appendChild(nodesG);
    svg.appendChild(viewportG);

    if (shouldFit) {
      fitView();
    } else {
      applyTransform();
    }

    renderInspector();
  }

  /* ---------- Pan / Zoom / Fit ---------- */
  function applyTransform() {
    const vp = document.getElementById("mm-viewport");
    if (vp) {
      vp.setAttribute("transform", `translate(${mm.tx.toFixed(1)}, ${mm.ty.toFixed(1)}) scale(${mm.scale.toFixed(3)})`);
    }
    const pctEl = document.getElementById("mm-zoom-pct");
    if (pctEl) pctEl.textContent = `${Math.round(mm.scale * 100)}%`;
  }

  function fitView() {
    const svg = document.getElementById("mindmap-svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const w = rect.width || 960;
    const h = rect.height || 640;
    const b = mm.bounds;
    if (!b.width || !b.height) return;

    const scaleX = (w - 28) / b.width;
    const scaleY = (h - 28) / b.height;
    mm.scale = Math.max(0.32, Math.min(1.15, Math.min(scaleX, scaleY)));
    mm.tx = w / 2 - (b.minX + b.width / 2) * mm.scale;
    mm.ty = h / 2 - (b.minY + b.height / 2) * mm.scale;
    applyTransform();
  }

  function zoomBy(factor, cx, cy) {
    const svg = document.getElementById("mindmap-svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = cx !== undefined ? cx - rect.left : rect.width / 2;
    const py = cy !== undefined ? cy - rect.top : rect.height / 2;
    const nextScale = Math.max(0.28, Math.min(2.4, mm.scale * factor));
    const ratio = nextScale / mm.scale;
    mm.tx = px - (px - mm.tx) * ratio;
    mm.ty = py - (py - mm.ty) * ratio;
    mm.scale = nextScale;
    applyTransform();
  }

  /* ---------- Side Inspector Panel ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderInspector() {
    const box = document.getElementById("mm-inspector");
    if (!box) return;
    const s = ui().mindmap;
    const uiAll = ui();

    const node = mm.selectedId ? mm.nodesById.get(mm.selectedId) : null;
    if (!node) {
      box.innerHTML = `
        <div class="mm-inspector-empty">
          <div class="mm-inspector-icon" aria-hidden="true">◎</div>
          <h3>${escapeHtml(s.inspectorEmptyTitle)}</h3>
          <p>${escapeHtml(s.inspectorEmptyDesc)}</p>
        </div>
      `;
      return;
    }

    const meta = node.meta || {};
    const titleText = meta.fullTitle || node.title;
    const descText = meta.detail || meta.goal || "";
    const links = meta.links || [];
    const keywords = meta.keywords || [];
    const commands = meta.commands || [];

    const checkBtnHtml = node.checkId
      ? `<button type="button" class="btn ${node.done ? "btn-primary" : "btn-outline-teal"} mm-ins-check" data-mm-ins-check="${escapeHtml(node.checkId)}">
          ${escapeHtml(node.done ? s.inspectorDone : s.inspectorMarkDone)}
        </button>`
      : `<span class="dom-stat">${escapeHtml(s.inspectorChildrenDone(node.doneCount, node.totalCount))}</span>`;

    const linksHtml = links.length
      ? `
        <div class="mm-ins-section">
          <h4>${escapeHtml(s.inspectorPracticeLinks)}</h4>
          <div class="mm-ins-links">
            ${links
              .map((lk) => {
                const isInt = lk.url.startsWith("#");
                const attrs = isInt
                  ? `href="${escapeHtml(lk.url)}" data-internal-anchor="${escapeHtml(lk.url)}"`
                  : `href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer"`;
                return `<a class="link-chip" ${attrs}>${escapeHtml(t(lk.label))}${isInt ? "" : " ↗"}</a>`;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    const kwHtml = keywords.length
      ? `
        <div class="mm-ins-section">
          <h4>${escapeHtml(s.inspectorKeywords)}</h4>
          <div class="tag-row" style="margin-top:0">
            ${keywords.map((k) => `<span class="kw-chip">${escapeHtml(k)}</span>`).join("")}
          </div>
        </div>
      `
      : "";

    const cmdHtml = commands.length
      ? `
        <div class="mm-ins-section">
          <h4>${escapeHtml(s.inspectorCommands)}</h4>
          <div class="mm-ins-cmds">
            ${commands
              .map(
                (c) => `
              <div class="cheat-item">
                <div class="cheat-head">
                  <span>${escapeHtml(t(c.label))}</span>
                  <button type="button" class="copy-btn" data-copy="${escapeHtml(c.cmd)}">${escapeHtml(uiAll.copyBtn)}</button>
                </div>
                <pre><code>${escapeHtml(c.cmd)}</code></pre>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const jumpDomain =
      meta.domainId && meta.domainId !== "prereq"
        ? `<button type="button" class="btn btn-ghost mm-ins-jump" data-mm-jump-domain="${escapeHtml(meta.domainId)}">${escapeHtml(s.inspectorOpenList)}</button>`
        : meta.domainId === "prereq" || meta.type === "prereq-root" || meta.type === "prereq-group"
          ? `<button type="button" class="btn btn-ghost mm-ins-jump" data-mm-jump-domain="prereq">${escapeHtml(s.inspectorOpenList)}</button>`
          : "";

    box.innerHTML = `
      <div class="mm-ins-head">
        <span class="code-pill" style="border-color:${accentColor(node.accent)};color:${accentColor(node.accent)}">${escapeHtml(
          meta.domainName || node.kind.toUpperCase()
        )}</span>
        ${checkBtnHtml}
      </div>
      <h3 class="mm-ins-title">${escapeHtml(titleText)}</h3>
      ${descText ? `<p class="mm-ins-desc">${escapeHtml(descText)}</p>` : ""}
      ${linksHtml}
      ${kwHtml}
      ${cmdHtml}
      ${jumpDomain ? `<div class="mm-ins-foot">${jumpDomain}</div>` : ""}
    `;
  }

  /* ---------- Presets & Export ---------- */
  function applyPreset(preset) {
    const DATA = window.ICOA_DATA;
    mm.collapsed.clear();

    if (preset === "tier1") {
      DATA.domains.forEach((d) => mm.collapsed.add(`mm-${d.id}-tier2`));
    } else if (preset === "domains") {
      mm.collapsed.add("mm-prereq");
      DATA.domains.forEach((d) => mm.collapsed.add(`mm-dom-${d.id}`));
    }

    document.querySelectorAll("[data-mm-preset]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mmPreset === preset);
    });
    renderSvg(true);
  }

  function exportStandaloneSvg() {
    const src = document.getElementById("mindmap-svg");
    if (!src) return;
    const b = mm.bounds;
    const bg = isLight() ? "#f6f8fb" : "#070c14";

    const clone = src.cloneNode(true);
    clone.setAttribute("xmlns", SVG_NS);
    clone.setAttribute("width", String(Math.ceil(b.width)));
    clone.setAttribute("height", String(Math.ceil(b.height)));
    clone.setAttribute("viewBox", `${b.minX} ${b.minY} ${b.width} ${b.height}`);

    const vp = clone.querySelector("#mm-viewport");
    if (vp) vp.removeAttribute("transform");

    const bgRect = el("rect", {
      x: b.minX,
      y: b.minY,
      width: b.width,
      height: b.height,
      fill: bg
    });
    clone.insertBefore(bgRect, clone.firstChild);

    const serialized = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `icoa-2027-mindmap-${mm.api.getLang()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    mm.api.showToast(ui().mindmap.toastExportedSvg);
  }

  /* ---------- Event Wiring ---------- */
  function bindCanvasEvents() {
    const svg = document.getElementById("mindmap-svg");
    if (!svg) return;

    svg.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      mm.isDragging = true;
      mm.dragMoved = false;
      mm.dragStartX = e.clientX;
      mm.dragStartY = e.clientY;
      mm.dragOriginTx = mm.tx;
      mm.dragOriginTy = mm.ty;
    });

    window.addEventListener("pointermove", (e) => {
      if (!mm.isDragging) return;
      const dx = e.clientX - mm.dragStartX;
      const dy = e.clientY - mm.dragStartY;
      if (!mm.dragMoved && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
        mm.dragMoved = true;
        svg.classList.add("is-dragging");
      }
      if (mm.dragMoved) {
        mm.tx = mm.dragOriginTx + dx;
        mm.ty = mm.dragOriginTy + dy;
        applyTransform();
      }
    });

    const endDrag = () => {
      if (!mm.isDragging) return;
      mm.isDragging = false;
      svg.classList.remove("is-dragging");
      // Reset dragMoved right after the click event tick so subsequent clicks always work
      setTimeout(() => {
        mm.dragMoved = false;
      }, 0);
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    svg.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        zoomBy(factor, e.clientX, e.clientY);
      },
      { passive: false }
    );

    svg.addEventListener("click", (e) => {
      if (mm.dragMoved) return;

      const checkCircle = e.target.closest("[data-mm-check]");
      if (checkCircle) {
        e.stopPropagation();
        const cid = checkCircle.getAttribute("data-mm-check");
        mm.selectedId = cid;
        mm.api.toggleCheck(cid);
        return;
      }

      const toggleEl = e.target.closest("[data-mm-toggle]");
      if (toggleEl) {
        e.stopPropagation();
        const tid = toggleEl.getAttribute("data-mm-toggle");
        if (mm.collapsed.has(tid)) mm.collapsed.delete(tid);
        else mm.collapsed.add(tid);
        renderSvg(false);
        return;
      }

      const nodeEl = e.target.closest("[data-mm-id]");
      if (nodeEl) {
        const nid = nodeEl.getAttribute("data-mm-id");
        mm.selectedId = nid;
        renderSvg(false);
      }
    });

    svg.addEventListener("dblclick", (e) => {
      const nodeEl = e.target.closest("[data-mm-id]");
      if (!nodeEl) return;
      const nid = nodeEl.getAttribute("data-mm-id");
      const node = mm.nodesById.get(nid);
      if (!node || node.kind === "root" || !node.children.length) return;
      if (mm.collapsed.has(nid)) mm.collapsed.delete(nid);
      else mm.collapsed.add(nid);
      renderSvg(false);
    });

    // Inspector interactions
    const inspector = document.getElementById("mm-inspector");
    if (inspector) {
      inspector.addEventListener("click", (e) => {
        const chkBtn = e.target.closest("[data-mm-ins-check]");
        if (chkBtn) {
          mm.api.toggleCheck(chkBtn.getAttribute("data-mm-ins-check"));
          return;
        }
        const jumpBtn = e.target.closest("[data-mm-jump-domain]");
        if (jumpBtn) {
          mm.api.jumpToRoadmapDomain(jumpBtn.getAttribute("data-mm-jump-domain"));
        }
      });
    }

    // Toolbar controls
    document.querySelectorAll("[data-mm-layout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mm.layout = btn.dataset.mmLayout === "tree" ? "tree" : "bilateral";
        document
          .querySelectorAll("[data-mm-layout]")
          .forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSvg(true);
      });
    });

    document.querySelectorAll("[data-mm-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.dataset.mmPreset));
    });

    const searchInput = document.getElementById("mm-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        mm.searchQuery = searchInput.value;
        renderSvg(false);
      });
    }

    const zoomIn = document.getElementById("mm-zoom-in");
    const zoomOut = document.getElementById("mm-zoom-out");
    const fitBtn = document.getElementById("mm-fit");
    const exportBtn = document.getElementById("mm-export-svg");
    const fsBtn = document.getElementById("mm-fullscreen");

    if (zoomIn) zoomIn.addEventListener("click", () => zoomBy(1.2));
    if (zoomOut) zoomOut.addEventListener("click", () => zoomBy(0.83));
    if (fitBtn) fitBtn.addEventListener("click", () => fitView());
    if (exportBtn) exportBtn.addEventListener("click", exportStandaloneSvg);

    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const shell = document.getElementById("mm-workspace-shell");
        if (!shell) return;
        const nextFs = !shell.classList.contains("is-fullscreen");
        shell.classList.toggle("is-fullscreen", nextFs);
        fsBtn.textContent = nextFs ? ui().mindmap.btnExitFullscreen : ui().mindmap.btnFullscreen;
        requestAnimationFrame(() => fitView());
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const shell = document.getElementById("mm-workspace-shell");
        if (shell && shell.classList.contains("is-fullscreen")) {
          shell.classList.remove("is-fullscreen");
          const btn = document.getElementById("mm-fullscreen");
          if (btn) btn.textContent = ui().mindmap.btnFullscreen;
          requestAnimationFrame(() => fitView());
        }
      }
    });
  }

  function init(api) {
    mm.api = api;
    if (!mm.initialized) {
      bindCanvasEvents();
      mm.initialized = true;
    }
    renderSvg(true);
  }

  function render(shouldFit) {
    if (!mm.api) return;
    renderSvg(!!shouldFit);
  }

  window.ICOA_MINDMAP = {
    init,
    render,
    fitView,
    // Exposed for automated layout/bounding-box verification in Node
    _buildAndLayoutForTest: function (api) {
      mm.api = api;
      const root = buildTree();
      const res = layoutMindMap(root);
      return { root, placedNodes: res.placedNodes, edges: res.edges, bounds: mm.bounds };
    }
  };
})();
