(function () {
  "use strict";

  const STORAGE_KEY = "simalungun_custom_nodes_v1";
  const SVG_NS = "http://www.w3.org/2000/svg";

  // ==================== Application State ====================
  const state = {
    baseData: window.SIMALUNGUN_DATA,
    treeData: null,
    nodeMap: new Map(),
    parentMap: new Map(),
    collapsedIds: new Set(),
    activeClanFilter: "all",
    dirClanFilter: "all",
    selectedNodeId: "root-simalungun",
    activeTab: "tree",
    transform: { x: 40, y: 40, scale: 0.85 },
    isDragging: false,
    dragStart: { x: 0, y: 0 },
    transformStart: { x: 0, y: 0 },
    layoutNodes: [],
    layoutLinks: [],
    layoutBounds: { width: 1000, height: 800 }
  };

  // ==================== DOM References ====================
  const el = {
    statsStrip: document.getElementById("statsStrip"),
    tabs: document.querySelectorAll(".tab-btn"),
    views: {
      tree: document.getElementById("view-tree"),
      directory: document.getElementById("view-directory"),
      tutur: document.getElementById("view-tutur"),
      archive: document.getElementById("view-archive")
    },
    clanFilters: document.getElementById("clanFilters"),
    dirFilters: document.getElementById("dirFilters"),
    treeSvg: document.getElementById("treeSvg"),
    treeViewport: document.getElementById("treeViewport"),
    treeLinks: document.getElementById("treeLinks"),
    treeNodes: document.getElementById("treeNodes"),
    zoomReadout: document.getElementById("zoomReadout"),
    detailPanel: document.getElementById("detailPanel"),
    directoryGrid: document.getElementById("directoryGrid"),
    globalSearch: document.getElementById("globalSearch"),
    searchClear: document.getElementById("searchClear"),
    searchDropdown: document.getElementById("searchDropdown"),
    tuturMargaA: document.getElementById("tuturMargaA"),
    tuturMargaB: document.getElementById("tuturMargaB"),
    ageGroup: document.getElementById("ageGroup"),
    tuturResult: document.getElementById("tuturResult"),
    nbListTutur: document.getElementById("nbListTutur"),
    nbListArchive: document.getElementById("nbListArchive"),
    archiveSummaryGrid: document.getElementById("archiveSummaryGrid"),
    archiveImage: document.getElementById("archiveImage"),
    btnToggleArchiveZoom: document.getElementById("btnToggleArchiveZoom"),
    btnExpandAll: document.getElementById("btnExpandAll"),
    btnCollapseBranches: document.getElementById("btnCollapseBranches"),
    btnFitTree: document.getElementById("btnFitTree"),
    btnZoomIn: document.getElementById("btnZoomIn"),
    btnZoomOut: document.getElementById("btnZoomOut"),
    btnOpenAddModal: document.getElementById("btnOpenAddModal"),
    btnCloseAddModal: document.getElementById("btnCloseAddModal"),
    btnCancelAddModal: document.getElementById("btnCancelAddModal"),
    btnExportJson: document.getElementById("btnExportJson"),
    btnResetCustom: document.getElementById("btnResetCustom"),
    addModal: document.getElementById("addModal"),
    addSubMargaForm: document.getElementById("addSubMargaForm"),
    inputParentBranch: document.getElementById("inputParentBranch"),
    inputSubName: document.getElementById("inputSubName"),
    inputSubRegion: document.getElementById("inputSubRegion"),
    inputSubDesc: document.getElementById("inputSubDesc"),
    toast: document.getElementById("toast")
  };

  // ==================== Utilities ====================
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.toast.classList.remove("show");
    }, 2800);
  }

  function getTheme(clan) {
    return state.baseData.margaThemes[clan] || state.baseData.margaThemes.simalungun;
  }

  function getTypeLabel(type) {
    const map = {
      root: "Suku / Induk",
      marga_pokok: "Marga Pokok",
      cabang: "Cabang / Rumpun",
      generasi: "Garis / Kerajaan",
      sub_marga: "Sub-Marga / Tokoh"
    };
    return map[type] || "Simpul";
  }

  // ==================== Data & LocalStorage Merge ====================
  function loadCustomNodes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomNodes(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function rebuildData() {
    state.treeData = deepClone(state.baseData.tree);
    state.nodeMap.clear();
    state.parentMap.clear();

    // Index base nodes first
    function indexTree(node, parent) {
      state.nodeMap.set(node.id, node);
      if (parent) state.parentMap.set(node.id, parent);
      if (Array.isArray(node.children)) {
        node.children.forEach((child) => indexTree(child, node));
      }
    }
    indexTree(state.treeData, null);

    // Attach user-added custom sub-marga
    const customItems = loadCustomNodes();
    customItems.forEach((item) => {
      const parent = state.nodeMap.get(item.parentId);
      if (!parent) return;
      if (!Array.isArray(parent.children)) parent.children = [];
      const newNode = {
        id: item.id,
        name: item.name,
        originalLabel: item.name + " (Tambahan Pengguna)",
        type: "sub_marga",
        clan: parent.clan,
        subtitle: item.region ? item.region : "Tambahan Pengguna",
        region: item.region || "",
        description: item.description || "Sub-marga tambahan yang dicatat oleh pengguna.",
        isCustom: true
      };
      parent.children.push(newNode);
      state.nodeMap.set(newNode.id, newNode);
      state.parentMap.set(newNode.id, parent);
    });
  }

  function getAncestors(nodeId) {
    const chain = [];
    let current = state.nodeMap.get(nodeId);
    while (current) {
      chain.unshift(current);
      current = state.parentMap.get(current.id);
    }
    return chain;
  }

  function countStats() {
    let margaPokok = 0;
    let cabang = 0;
    let subMarga = 0;
    let customCount = 0;

    state.nodeMap.forEach((node) => {
      if (node.type === "marga_pokok") margaPokok++;
      else if (node.type === "cabang") cabang++;
      else if (node.type === "sub_marga") {
        subMarga++;
        if (node.isCustom) customCount++;
      }
    });

    return { margaPokok, cabang, subMarga, customCount };
  }

  function countDescendants(node) {
    if (!node.children || node.children.length === 0) return 0;
    return node.children.reduce((acc, ch) => acc + 1 + countDescendants(ch), 0);
  }

  // ==================== Filtered Tree Construction ====================
  function getDisplayRoot() {
    if (state.activeClanFilter === "all") {
      return state.treeData;
    }
    const clanNode = (state.treeData.children || []).find(
      (c) => c.clan === state.activeClanFilter
    );
    return clanNode || state.treeData;
  }

  // ==================== Tidy Horizontal Tree Layout ====================
  function getNodeSize(node) {
    if (node.type === "root") return { w: 168, h: 66 };
    if (node.type === "marga_pokok") return { w: 196, h: 58 };
    if (node.type === "cabang") return { w: 238, h: 58 };
    if (node.type === "generasi") return { w: 238, h: 58 };
    return { w: 244, h: node.subtitle ? 48 : 38 };
  }

  function computeTreeLayout() {
    const root = getDisplayRoot();
    const nodes = [];
    const links = [];
    const colWidths = new Map();
    const rowGap = 14;
    const clanGap = 28;
    const colGap = 68;

    // Pass 1: build visible wrapper tree & find max width per depth
    function buildWrap(dataNode, depth) {
      const size = getNodeSize(dataNode);
      colWidths.set(depth, Math.max(colWidths.get(depth) || 0, size.w));

      const hasChildren = Array.isArray(dataNode.children) && dataNode.children.length > 0;
      const isCollapsed = state.collapsedIds.has(dataNode.id);
      const wrap = {
        data: dataNode,
        depth,
        w: size.w,
        h: size.h,
        x: 0,
        y: 0,
        hasChildren,
        isCollapsed,
        hiddenCount: hasChildren && isCollapsed ? countDescendants(dataNode) : 0,
        children: []
      };

      if (hasChildren && !isCollapsed) {
        wrap.children = dataNode.children.map((ch) => buildWrap(ch, depth + 1));
      }
      return wrap;
    }

    const wrappedRoot = buildWrap(root, 0);

    // Compute x coordinates for each depth column
    const depthX = new Map();
    let cursorX = 36;
    const maxDepth = Math.max(...colWidths.keys());
    for (let d = 0; d <= maxDepth; d++) {
      depthX.set(d, cursorX);
      cursorX += (colWidths.get(d) || 200) + colGap;
    }

    // Pass 2: assign Y positions bottom-up
    let currentY = 36;
    let lastTopClan = null;

    function assignCoords(wrap) {
      wrap.x = depthX.get(wrap.depth);

      if (wrap.children.length === 0) {
        if (lastTopClan && wrap.data.clan !== lastTopClan) {
          currentY += clanGap;
        }
        lastTopClan = wrap.data.clan;
        wrap.y = currentY;
        currentY += wrap.h + rowGap;
      } else {
        wrap.children.forEach(assignCoords);
        const first = wrap.children[0];
        const last = wrap.children[wrap.children.length - 1];
        const topCenter = first.y + first.h / 2;
        const bottomCenter = last.y + last.h / 2;
        wrap.y = (topCenter + bottomCenter) / 2 - wrap.h / 2;
      }

      nodes.push(wrap);
      wrap.children.forEach((child) => {
        links.push({ source: wrap, target: child });
      });
    }

    assignCoords(wrappedRoot);

    state.layoutNodes = nodes;
    state.layoutLinks = links;
    state.layoutBounds = {
      width: cursorX + 40,
      height: Math.max(currentY + 40, 420)
    };
  }

  // ==================== Render SVG Tree ====================
  function createSvgEl(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  }

  function truncateText(str, maxLen) {
    if (!str) return "";
    return str.length > maxLen ? str.slice(0, maxLen - 1) + "…" : str;
  }

  function renderTree() {
    computeTreeLayout();

    const selectedAncestors = new Set(getAncestors(state.selectedNodeId).map((n) => n.id));
    const selectedNode = state.nodeMap.get(state.selectedNodeId);
    const selectedChildIds = new Set(
      selectedNode && selectedNode.children ? selectedNode.children.map((c) => c.id) : []
    );

    el.treeLinks.innerHTML = "";
    el.treeNodes.innerHTML = "";

    // 1. Render Bezier Connectors
    state.layoutLinks.forEach(({ source, target }) => {
      const sx = source.x + source.w;
      const sy = source.y + source.h / 2;
      const tx = target.x;
      const ty = target.y + target.h / 2;
      const midX = sx + (tx - sx) * 0.52;

      const d = `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${ty}, ${tx} ${ty}`;
      const theme = getTheme(target.data.clan);

      const isPathHighlighted =
        (selectedAncestors.has(source.data.id) && selectedAncestors.has(target.data.id)) ||
        (source.data.id === state.selectedNodeId && selectedChildIds.has(target.data.id));

      const path = createSvgEl("path", {
        d,
        class: `tree-link ${isPathHighlighted ? "highlighted" : ""}`,
        stroke: theme.color
      });
      el.treeLinks.appendChild(path);
    });

    // 2. Render Nodes
    state.layoutNodes.forEach((wrap) => {
      const node = wrap.data;
      const theme = getTheme(node.clan);
      const isSelected = node.id === state.selectedNodeId;
      const isAncestor = selectedAncestors.has(node.id);

      const g = createSvgEl("g", {
        class: `tree-node ${isSelected ? "selected" : ""}`,
        transform: `translate(${wrap.x}, ${wrap.y})`,
        "data-id": node.id
      });

      // Box styling based on node level
      let fill = "#FFFFFF";
      let stroke = theme.border;
      let strokeWidth = isSelected ? 2.8 : isAncestor ? 2 : 1.3;
      let titleColor = "#1F1A17";
      let subColor = "#6B6056";
      let rx = 10;

      if (node.type === "root") {
        fill = "#231D19";
        stroke = "#C9963B";
        strokeWidth = 2.4;
        titleColor = "#FFF8EC";
        subColor = "#E6CE9E";
        rx = 16;
      } else if (node.type === "marga_pokok") {
        fill = theme.color;
        stroke = isSelected ? "#F5D08A" : theme.color;
        titleColor = "#FFFFFF";
        subColor = "rgba(255,255,255,0.84)";
        rx = 12;
      } else if (node.type === "cabang" || node.type === "generasi") {
        fill = theme.soft;
        stroke = isSelected ? theme.color : theme.border;
        rx = 11;
      } else if (node.isCustom) {
        fill = "#F3FBF5";
        stroke = isSelected ? "#1F6B36" : "#8CC99D";
      }

      const rect = createSvgEl("rect", {
        class: "node-box",
        width: wrap.w,
        height: wrap.h,
        rx,
        ry: rx,
        fill,
        stroke,
        "stroke-width": strokeWidth
      });
      g.appendChild(rect);

      // Left colored accent bar for cabang / generasi / sub_marga
      if (node.type !== "root" && node.type !== "marga_pokok") {
        const bar = createSvgEl("rect", {
          x: 0,
          y: 6,
          width: 4.5,
          height: wrap.h - 12,
          rx: 2,
          fill: node.isCustom ? "#257A3E" : theme.color
        });
        g.appendChild(bar);
      }

      // Title text
      const hasSub = Boolean(node.subtitle);
      const titleY = hasSub ? 22 : wrap.h / 2 + 5;
      const titleFontSize =
        node.type === "root" ? 15 : node.type === "marga_pokok" ? 14.5 : node.type === "sub_marga" ? 12.6 : 13.2;

      const titleEl = createSvgEl("text", {
        x: node.type === "root" || node.type === "marga_pokok" ? 16 : 14,
        y: titleY,
        fill: titleColor,
        "font-size": titleFontSize,
        "font-weight": node.type === "sub_marga" ? "600" : "700",
        "font-family":
          node.type === "root" || node.type === "marga_pokok"
            ? '"Playfair Display", Georgia, serif'
            : '"Plus Jakarta Sans", sans-serif'
      });
      titleEl.textContent = truncateText(node.name, node.type === "root" ? 18 : 29);
      g.appendChild(titleEl);

      // Subtitle text
      if (hasSub) {
        const subEl = createSvgEl("text", {
          x: node.type === "root" || node.type === "marga_pokok" ? 16 : 14,
          y: 39,
          fill: subColor,
          "font-size": 10.8,
          "font-weight": "500"
        });
        subEl.textContent = truncateText(node.subtitle, 34);
        g.appendChild(subEl);
      }

      // Click handler to select node
      g.addEventListener("click", (evt) => {
        evt.stopPropagation();
        selectNode(node.id);
      });

      // Collapse / Expand Toggle Button on nodes with children
      if (wrap.hasChildren) {
        const toggleG = createSvgEl("g", {
          class: "node-toggle-btn",
          transform: `translate(${wrap.w}, ${wrap.h / 2})`
        });

        const circle = createSvgEl("circle", {
          r: wrap.isCollapsed ? 12 : 9.5,
          fill: wrap.isCollapsed ? theme.color : "#FFFFFF",
          stroke: theme.color,
          "stroke-width": 1.8
        });
        toggleG.appendChild(circle);

        const sym = createSvgEl("text", {
          x: 0,
          y: 3.8,
          "text-anchor": "middle",
          fill: wrap.isCollapsed ? "#FFFFFF" : theme.color,
          "font-size": wrap.isCollapsed ? 10 : 12,
          "font-weight": "700"
        });
        sym.textContent = wrap.isCollapsed ? `+${wrap.hiddenCount}` : "−";
        toggleG.appendChild(sym);

        toggleG.addEventListener("click", (evt) => {
          evt.stopPropagation();
          if (state.collapsedIds.has(node.id)) {
            state.collapsedIds.delete(node.id);
          } else {
            state.collapsedIds.add(node.id);
          }
          renderTree();
        });

        g.appendChild(toggleG);
      }

      el.treeNodes.appendChild(g);
    });

    applyViewportTransform();
  }

  // ==================== Pan, Zoom & Camera ====================
  function applyViewportTransform() {
    const { x, y, scale } = state.transform;
    el.treeViewport.setAttribute("transform", `translate(${x}, ${y}) scale(${scale})`);
    el.zoomReadout.textContent = `${Math.round(scale * 100)}%`;
  }

  function fitTreeToScreen() {
    const rect = el.treeSvg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const pad = 32;
    const scaleX = (rect.width - pad * 2) / state.layoutBounds.width;
    const scaleY = (rect.height - pad * 2) / state.layoutBounds.height;
    const scale = Math.max(0.16, Math.min(1.05, Math.min(scaleX, scaleY)));

    const x = (rect.width - state.layoutBounds.width * scale) / 2;
    const y = (rect.height - state.layoutBounds.height * scale) / 2;

    state.transform = { x, y, scale };
    applyViewportTransform();
  }

  function centerOnNode(nodeId) {
    const wrap = state.layoutNodes.find((n) => n.data.id === nodeId);
    if (!wrap) return;
    const rect = el.treeSvg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const targetScale = Math.max(state.transform.scale, 0.92);
    const cx = wrap.x + wrap.w / 2;
    const cy = wrap.y + wrap.h / 2;

    state.transform = {
      scale: targetScale,
      x: rect.width / 2 - cx * targetScale,
      y: rect.height / 2 - cy * targetScale
    };
    applyViewportTransform();
  }

  function zoomBy(factor, clientX, clientY) {
    const rect = el.treeSvg.getBoundingClientRect();
    const px = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const py = clientY !== undefined ? clientY - rect.top : rect.height / 2;

    const oldScale = state.transform.scale;
    const newScale = Math.max(0.28, Math.min(2.2, oldScale * factor));
    const ratio = newScale / oldScale;

    state.transform.x = px - (px - state.transform.x) * ratio;
    state.transform.y = py - (py - state.transform.y) * ratio;
    state.transform.scale = newScale;
    applyViewportTransform();
  }

  function setupPanZoom() {
    el.treeSvg.addEventListener("pointerdown", (evt) => {
      if (evt.target.closest(".tree-node")) return;
      state.isDragging = true;
      el.treeSvg.classList.add("grabbing");
      el.treeSvg.setPointerCapture(evt.pointerId);
      state.dragStart = { x: evt.clientX, y: evt.clientY };
      state.transformStart = { x: state.transform.x, y: state.transform.y };
    });

    el.treeSvg.addEventListener("pointermove", (evt) => {
      if (!state.isDragging) return;
      const dx = evt.clientX - state.dragStart.x;
      const dy = evt.clientY - state.dragStart.y;
      state.transform.x = state.transformStart.x + dx;
      state.transform.y = state.transformStart.y + dy;
      applyViewportTransform();
    });

    function endDrag(evt) {
      if (!state.isDragging) return;
      state.isDragging = false;
      el.treeSvg.classList.remove("grabbing");
      try {
        el.treeSvg.releasePointerCapture(evt.pointerId);
      } catch {}
    }

    el.treeSvg.addEventListener("pointerup", endDrag);
    el.treeSvg.addEventListener("pointercancel", endDrag);

    el.treeSvg.addEventListener(
      "wheel",
      (evt) => {
        evt.preventDefault();
        const factor = evt.deltaY < 0 ? 1.12 : 0.89;
        zoomBy(factor, evt.clientX, evt.clientY);
      },
      { passive: false }
    );
  }

  // ==================== Detail Panel ====================
  function selectNode(nodeId, shouldCenter = false) {
    if (!state.nodeMap.has(nodeId)) return;
    state.selectedNodeId = nodeId;
    renderTree();
    renderDetailPanel();
    if (shouldCenter) centerOnNode(nodeId);
  }

  function focusNodeFromAnywhere(nodeId) {
    const node = state.nodeMap.get(nodeId);
    if (!node) return;

    // Switch to Tree tab
    switchTab("tree");

    // If current clan filter excludes this node, reset filter to 'all'
    if (state.activeClanFilter !== "all" && node.clan !== state.activeClanFilter) {
      setClanFilter("all", false);
    }

    // Ensure all ancestors are expanded
    getAncestors(nodeId).forEach((anc) => state.collapsedIds.delete(anc.id));

    state.selectedNodeId = nodeId;
    renderTree();
    renderDetailPanel();
    centerOnNode(nodeId);
  }

  function renderDetailPanel() {
    const node = state.nodeMap.get(state.selectedNodeId) || state.treeData;
    const theme = getTheme(node.clan);
    const ancestors = getAncestors(node.id);
    const parent = state.parentMap.get(node.id);
    const siblings = parent && parent.children
      ? parent.children.filter((ch) => ch.id !== node.id)
      : [];
    const children = node.children || [];

    const metaItems = [];
    if (node.clan !== "simalungun") {
      metaItems.push({ label: "Marga Pokok", value: theme.name });
    }
    if (node.region) {
      metaItems.push({ label: "Wilayah / Pamatang", value: node.region });
    }
    if (node.era) {
      metaItems.push({ label: "Tahun Tercatat", value: node.era });
    }
    if (node.titleHonorific) {
      metaItems.push({ label: "Gelar", value: node.titleHonorific });
    }
    if (node.badge) {
      metaItems.push({ label: "Keterangan Rumpun", value: node.badge });
    }
    if (children.length > 0) {
      metaItems.push({
        label: "Jumlah Turunan",
        value: `${children.length} langsung (${countDescendants(node)} total)`
      });
    }

    const breadcrumbHtml = ancestors
      .map(
        (a, idx) =>
          `${idx > 0 ? '<span class="crumb-sep">›</span>' : ""}<button type="button" class="crumb-btn" data-jump="${escapeHtml(a.id)}">${escapeHtml(a.name)}</button>`
      )
      .join("");

    const childrenHtml =
      children.length > 0
        ? `<div>
            <p class="detail-section-label">Cabang / Sub-Marga Di Bawahnya (${children.length})</p>
            <div class="chip-list">
              ${children
                .map(
                  (c) =>
                    `<button type="button" class="node-chip" data-jump="${escapeHtml(c.id)}">${escapeHtml(c.name)}</button>`
                )
                .join("")}
            </div>
            ${
              node.hasMoreNote
                ? `<p style="margin:8px 0 0;font-size:0.78rem;color:var(--ink-muted);font-style:italic">* Pada bagan asli tertulis "dan lain-lain" di bagian akhir daftar ini.</p>`
                : ""
            }
          </div>`
        : "";

    const siblingsHtml =
      siblings.length > 0 && node.type === "sub_marga"
        ? `<div>
            <p class="detail-section-label">Serumpun dalam ${escapeHtml(parent.name)} (${siblings.length})</p>
            <div class="chip-list">
              ${siblings
                .map(
                  (s) =>
                    `<button type="button" class="node-chip" data-jump="${escapeHtml(s.id)}">${escapeHtml(s.name)}</button>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    const tuturHint =
      node.clan === "simalungun"
        ? `<strong>Catatan Penting Bagan (NB)</strong> Urutan marga Damanik, Purba, Sinaga, dan Saragih pada bagan <em>bukan</em> menunjukkan kedudukan abang-adek.`
        : `<strong>Panduan Tutur Semarga (${escapeHtml(theme.name)})</strong> Dalam pergaulan sesama marga <strong>${escapeHtml(theme.name)}</strong>, panggilan adalah <em>Abang / Bapak</em> bagi yang lebih tua, dan panggilan <em>Abang timbal balik</em> bagi yang sebaya (NB Hal. 279).`;

    const canAddChild = node.type === "cabang" || node.type === "generasi";

    el.detailPanel.innerHTML = `
      <div class="detail-header">
        <div class="detail-badges">
          <span class="badge badge-clan" style="background:${theme.color}">${escapeHtml(theme.name)}</span>
          <span class="badge badge-type">${escapeHtml(getTypeLabel(node.type))}</span>
          ${node.isCustom ? '<span class="badge badge-custom">Tambahan Pengguna</span>' : ""}
        </div>
        <h2 class="detail-title">${escapeHtml(node.name)}</h2>
        ${
          node.originalLabel
            ? `<div class="detail-original" title="Teks pada bagan halaman 279">${escapeHtml(node.originalLabel)}</div>`
            : ""
        }
      </div>

      <div class="detail-body">
        <div>
          <p class="detail-section-label">Jalur Silsilah</p>
          <div class="breadcrumb-list">${breadcrumbHtml}</div>
        </div>

        ${
          node.description
            ? `<div>
                <p class="detail-section-label">Keterangan</p>
                <p class="detail-desc">${escapeHtml(node.description)}</p>
              </div>`
            : ""
        }

        ${
          metaItems.length > 0
            ? `<div class="meta-grid">
                ${metaItems
                  .map(
                    (m) => `<div class="meta-box"><strong>${escapeHtml(m.label)}</strong><span>${escapeHtml(m.value)}</span></div>`
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${childrenHtml}
        ${siblingsHtml}

        <div class="tutur-callout">${tuturHint}</div>
      </div>

      <div class="detail-footer">
        <button type="button" class="btn" id="btnCenterSelected">Fokus di Pohon</button>
        ${
          canAddChild
            ? `<button type="button" class="btn btn-gold" id="btnAddUnderSelected">+ Tambah di Cabang Ini</button>`
            : ""
        }
        ${
          node.type === "sub_marga"
            ? `<button type="button" class="btn" id="btnCheckTuturThis">Cek Tutur Marga Ini</button>`
            : ""
        }
        ${
          node.isCustom
            ? `<button type="button" class="btn btn-danger-soft" id="btnDeleteCustomNode">Hapus Entri</button>`
            : ""
        }
      </div>
    `;

    // Bind detail panel internal buttons
    el.detailPanel.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        focusNodeFromAnywhere(btn.getAttribute("data-jump"));
      });
    });

    const btnCenter = document.getElementById("btnCenterSelected");
    if (btnCenter) btnCenter.addEventListener("click", () => centerOnNode(node.id));

    const btnAddUnder = document.getElementById("btnAddUnderSelected");
    if (btnAddUnder) {
      btnAddUnder.addEventListener("click", () => openAddModal(node.id));
    }

    const btnTuturThis = document.getElementById("btnCheckTuturThis");
    if (btnTuturThis) {
      btnTuturThis.addEventListener("click", () => {
        el.tuturMargaA.value = node.id;
        updateTuturResult();
        switchTab("tutur");
      });
    }

    const btnDel = document.getElementById("btnDeleteCustomNode");
    if (btnDel) {
      btnDel.addEventListener("click", () => deleteCustomNode(node.id));
    }
  }

  // ==================== Directory View ====================
  function renderDirectory() {
    const clans = (state.treeData.children || []).filter(
      (c) => state.dirClanFilter === "all" || c.clan === state.dirClanFilter
    );

    el.directoryGrid.innerHTML = clans
      .map((clanNode) => {
        const theme = getTheme(clanNode.clan);
        const totalLeaves = countLeaves(clanNode);

        const branchesHtml = (clanNode.children || [])
          .map((branch) => {
            // Damanik has an intermediate generation node (Raja Namartuah, Raja Jumorlang, Damanik Nagur)
            const hasGenerasi =
              branch.children &&
              branch.children.length > 0 &&
              branch.children[0].type === "generasi";

            if (hasGenerasi) {
              const gen = branch.children[0];
              const leaves = gen.children || [];
              return `
                <div class="branch-block">
                  <div class="branch-block-title">
                    <span>${escapeHtml(branch.name)} → ${escapeHtml(gen.name)}</span>
                    <span class="badge badge-type">${leaves.length}</span>
                  </div>
                  <p class="branch-block-sub">${escapeHtml(branch.subtitle || "")}${gen.subtitle ? " · " + escapeHtml(gen.subtitle) : ""}</p>
                  <div class="sub-list">
                    ${leaves
                      .map(
                        (leaf) =>
                          `<button type="button" class="sub-pill" data-dir-jump="${escapeHtml(leaf.id)}">
                            ${escapeHtml(leaf.name)}
                            ${leaf.region ? `<small>(${escapeHtml(leaf.region)})</small>` : ""}
                          </button>`
                      )
                      .join("")}
                  </div>
                </div>
              `;
            }

            const leaves = branch.children || [];
            return `
              <div class="branch-block">
                <div class="branch-block-title">
                  <span>${escapeHtml(branch.name)}</span>
                  <span class="badge badge-type">${leaves.length}</span>
                </div>
                ${branch.subtitle ? `<p class="branch-block-sub">${escapeHtml(branch.subtitle)}</p>` : ""}
                <div class="sub-list">
                  ${leaves
                    .map(
                      (leaf) =>
                        `<button type="button" class="sub-pill" data-dir-jump="${escapeHtml(leaf.id)}">
                          ${escapeHtml(leaf.name)}
                          ${leaf.isCustom ? "<small>• Baru</small>" : ""}
                        </button>`
                    )
                    .join("")}
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="clan-card">
            <div class="clan-card-head" style="background:${theme.color}">
              <h3>
                <span>${escapeHtml(clanNode.name)}</span>
                <span style="font-family:var(--font-sans);font-size:0.78rem;background:rgba(255,255,255,0.18);padding:3px 10px;border-radius:999px">${totalLeaves} Sub-Marga</span>
              </h3>
              <p>${escapeHtml(theme.tagline || clanNode.subtitle || "")}</p>
            </div>
            <div class="clan-card-body">
              ${branchesHtml}
            </div>
          </article>
        `;
      })
      .join("");

    el.directoryGrid.querySelectorAll("[data-dir-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        focusNodeFromAnywhere(btn.getAttribute("data-dir-jump"));
      });
    });
  }

  function countLeaves(node) {
    if (!node.children || node.children.length === 0) return 1;
    return node.children.reduce((sum, ch) => sum + countLeaves(ch), 0);
  }

  // ==================== Global Search ====================
  function setupSearch() {
    function runSearch() {
      const q = el.globalSearch.value.trim().toLowerCase();
      el.searchClear.classList.toggle("visible", q.length > 0);

      if (!q) {
        el.searchDropdown.classList.remove("open");
        el.searchDropdown.innerHTML = "";
        return;
      }

      const matches = [];
      state.nodeMap.forEach((node) => {
        if (node.type === "root") return;
        const hay = [
          node.name,
          node.originalLabel,
          node.subtitle,
          node.region,
          node.badge,
          node.description
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (hay.includes(q)) {
          matches.push(node);
        }
      });

      if (matches.length === 0) {
        el.searchDropdown.innerHTML = `<div class="search-empty">Tidak ditemukan marga atau wilayah untuk "<strong>${escapeHtml(q)}</strong>".</div>`;
      } else {
        el.searchDropdown.innerHTML = matches
          .slice(0, 14)
          .map((node) => {
            const theme = getTheme(node.clan);
            const path = getAncestors(node.id)
              .slice(1)
              .map((a) => a.name)
              .join(" › ");
            return `
              <button type="button" class="search-item" data-search-id="${escapeHtml(node.id)}">
                <div>
                  <span class="search-item-title">${escapeHtml(node.name)}</span>
                  <span class="search-item-path">${escapeHtml(path)}</span>
                </div>
                <span class="badge badge-clan" style="background:${theme.color}">${escapeHtml(theme.name)}</span>
              </button>
            `;
          })
          .join("");

        el.searchDropdown.querySelectorAll("[data-search-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-search-id");
            el.searchDropdown.classList.remove("open");
            focusNodeFromAnywhere(id);
          });
        });
      }
      el.searchDropdown.classList.add("open");
    }

    el.globalSearch.addEventListener("input", runSearch);
    el.globalSearch.addEventListener("focus", runSearch);
    el.globalSearch.addEventListener("keydown", (evt) => {
      if (evt.key === "Enter") {
        const first = el.searchDropdown.querySelector("[data-search-id]");
        if (first) {
          evt.preventDefault();
          first.click();
        }
      } else if (evt.key === "Escape") {
        el.searchDropdown.classList.remove("open");
      }
    });

    el.searchClear.addEventListener("click", () => {
      el.globalSearch.value = "";
      el.searchClear.classList.remove("visible");
      el.searchDropdown.classList.remove("open");
      el.globalSearch.focus();
    });

    document.addEventListener("click", (evt) => {
      if (!evt.target.closest(".search-wrap")) {
        el.searchDropdown.classList.remove("open");
      }
    });
  }

  // ==================== Tutur & Hubungan Calculator ====================
  function populateTuturSelects() {
    const prevA = el.tuturMargaA.value;
    const prevB = el.tuturMargaB.value;

    const groupsHtml = (state.treeData.children || [])
      .map((clanNode) => {
        const leaves = [];
        function collectLeaves(n) {
          if (n.type === "sub_marga") leaves.push(n);
          if (n.children) n.children.forEach(collectLeaves);
        }
        collectLeaves(clanNode);

        return `<optgroup label="Marga Pokok ${escapeHtml(clanNode.name)}">
          ${leaves
            .map(
              (leaf) =>
                `<option value="${escapeHtml(leaf.id)}">${escapeHtml(leaf.name)}${
                  leaf.region ? " (" + escapeHtml(leaf.region) + ")" : ""
                }</option>`
            )
            .join("")}
        </optgroup>`;
      })
      .join("");

    el.tuturMargaA.innerHTML = groupsHtml;
    el.tuturMargaB.innerHTML = groupsHtml;

    el.tuturMargaA.value = prevA && state.nodeMap.has(prevA) ? prevA : "damanik-uluan";
    el.tuturMargaB.value = prevB && state.nodeMap.has(prevB) ? prevB : "damanik-torkis";
    updateTuturResult();
  }

  function updateTuturResult() {
    const nodeA = state.nodeMap.get(el.tuturMargaA.value);
    const nodeB = state.nodeMap.get(el.tuturMargaB.value);
    if (!nodeA || !nodeB) return;

    const checkedRadio = el.ageGroup.querySelector('input[name="ageRelation"]:checked');
    const ageRel = checkedRadio ? checkedRadio.value : "older";

    const themeA = getTheme(nodeA.clan);
    const themeB = getTheme(nodeB.clan);
    const sameClan = nodeA.clan === nodeB.clan;

    const ancA = getAncestors(nodeA.id);
    const ancB = getAncestors(nodeB.id);
    const branchA = ancA.find((n) => n.type === "cabang");
    const branchB = ancB.find((n) => n.type === "cabang");
    const sameBranch = sameClan && branchA && branchB && branchA.id === branchB.id;

    let statusBadge = "";
    let heading = "";
    let answerHtml = "";
    let noteText = "";

    if (sameClan) {
      statusBadge = sameBranch
        ? `<span class="badge badge-clan" style="background:${themeA.color}">Satu Marga Pokok &amp; Satu Rumpun</span>`
        : `<span class="badge badge-clan" style="background:${themeA.color}">Satu Marga Pokok (${escapeHtml(themeA.name)})</span>`;

      heading = `Sanina / Saudara Semarga ${themeA.name}`;

      let sapaan = "";
      if (ageRel === "older") {
        sapaan = `Karena lawan bicara <strong>lebih tua</strong>, sesuai NB poin 3 pada bagan, sapaan/tutur pergaulan dalam satu marga adalah <strong>Abang</strong> atau <strong>Bapak</strong> (sesuai selisih generasi/usia).`;
      } else if (ageRel === "same") {
        sapaan = `Karena lawan bicara <strong>sebaya</strong>, sesuai NB poin 3 pada bagan, sapaan/tutur pergaulan adalah <strong>Abang secara timbal balik</strong> (saling memanggil abang sebagai bentuk saling menghormati).`;
      } else {
        sapaan = `Karena lawan bicara <strong>lebih muda</strong>, ia menyapa Anda <strong>Abang / Bapak</strong>, sedangkan Anda menyapanya sebagai adik (<em>anggi</em>) atau panggilan akrab yang santun.`;
      }

      answerHtml = `
        <div class="tutur-answer-box" style="border-left-color:${themeA.color}">
          <strong>Panduan Sapaan (Tutur):</strong><br />
          ${sapaan}
        </div>
      `;

      noteText = sameBranch
        ? `Keduanya berada di bawah rumpun cabang yang sama, yaitu <strong>${escapeHtml(branchA.name)}</strong>. Ingat NB poin 1: urutan penulisan sub-marga pada bagan <em>bukan</em> menunjukkan siapa abang dan siapa adik.`
        : `Keduanya sama-sama bermarga pokok <strong>${escapeHtml(themeA.name)}</strong>, masing-masing dari cabang <strong>${escapeHtml(branchA ? branchA.name : "-")}</strong> dan <strong>${escapeHtml(branchB ? branchB.name : "-")}</strong>. Urutan cabang pada bagan tidak menentukan kedudukan abang-adek.`;
    } else {
      statusBadge = `<span class="badge badge-type">Berbeda Marga Pokok</span>`;
      heading = `${themeA.name} ↔ ${themeB.name} (Lintas Marga SISADAPUR)`;

      answerHtml = `
        <div class="tutur-answer-box" style="border-left-color:var(--gold-accent)">
          <strong>Penentuan Tutur Lintas Marga:</strong><br />
          <strong>${escapeHtml(nodeA.name)}</strong> (${escapeHtml(themeA.name)}) dan <strong>${escapeHtml(nodeB.name)}</strong> (${escapeHtml(themeB.name)}) berasal dari marga pokok yang berbeda. Dalam adat Simalungun, tutur antar-marga ditentukan melalui <em>martutur</em> (menelusuri hubungan perkawinan keluarga dalam kerangka <strong>Tolu Sahundulan</strong>: apakah berkedudukan sebagai <em>Tondong</em>, <em>Anak Boru</em>, atau saling berkerabat melalui garis ibu/istri).
        </div>
      `;

      noteText = `Jika belum ditemukan pertalian perkawinan langsung, dalam pergaulan umum tetap mengedepankan sapaan hormat sesuai usia (seperti Abang/Bapak/Lawei/Boru sesuai konteks adat setempat).`;
    }

    el.tuturResult.innerHTML = `
      <div class="tutur-result-header">
        <h3>${escapeHtml(heading)}</h3>
        ${statusBadge}
      </div>
      <p style="margin:0 0 8px;font-size:0.84rem;color:var(--ink-secondary)">
        <strong>${escapeHtml(nodeA.name)}</strong> ↔ <strong>${escapeHtml(nodeB.name)}</strong>
      </p>
      ${answerHtml}
      <p style="margin:0;font-size:0.83rem;color:var(--ink-secondary)">${noteText}</p>
    `;
  }

  // ==================== NB Notes & Archive Summary ====================
  function renderNotesAndSummary() {
    const nbHtml = state.baseData.meta.notes
      .map(
        (note, idx) =>
          `<li><span class="nb-num">${idx + 1}</span><span>${escapeHtml(note)}</span></li>`
      )
      .join("");

    el.nbListTutur.innerHTML = nbHtml;
    el.nbListArchive.innerHTML = nbHtml;

    const stats = countStats();
    el.statsStrip.innerHTML = `
      <span class="stat-pill">${stats.margaPokok} Marga Pokok</span>
      <span class="stat-pill">${stats.cabang} Cabang Utama</span>
      <span class="stat-pill">${stats.subMarga} Sub-Marga${stats.customCount ? ` (+${stats.customCount} baru)` : ""}</span>
    `;

    el.archiveSummaryGrid.innerHTML = `
      <div class="meta-box"><strong>Marga Pokok</strong><span>${stats.margaPokok} (SISADAPUR)</span></div>
      <div class="meta-box"><strong>Cabang Utama</strong><span>${stats.cabang} Rumpun</span></div>
      <div class="meta-box"><strong>Total Sub-Marga</strong><span>${stats.subMarga} Entri</span></div>
      <div class="meta-box"><strong>Tambahan Pengguna</strong><span>${stats.customCount} Entri Lokal</span></div>
    `;
  }

  // ==================== Add / Delete Custom Sub-Marga Modal ====================
  function populateParentBranchSelect() {
    const options = [];
    (state.treeData.children || []).forEach((clanNode) => {
      const groupOpts = [];
      (clanNode.children || []).forEach((branch) => {
        const hasGen =
          branch.children &&
          branch.children.length > 0 &&
          branch.children[0].type === "generasi";
        if (hasGen) {
          const gen = branch.children[0];
          groupOpts.push(
            `<option value="${escapeHtml(gen.id)}">${escapeHtml(branch.name)} › ${escapeHtml(gen.name)}</option>`
          );
        } else {
          groupOpts.push(
            `<option value="${escapeHtml(branch.id)}">${escapeHtml(branch.name)}</option>`
          );
        }
      });
      options.push(
        `<optgroup label="Marga ${escapeHtml(clanNode.name)}">${groupOpts.join("")}</optgroup>`
      );
    });
    el.inputParentBranch.innerHTML = options.join("");
  }

  function openAddModal(preselectParentId) {
    populateParentBranchSelect();
    if (preselectParentId) {
      // If user clicked a Damanik cabang whose child is a generasi, select the generasi
      const target = state.nodeMap.get(preselectParentId);
      if (
        target &&
        target.children &&
        target.children.length > 0 &&
        target.children[0].type === "generasi"
      ) {
        el.inputParentBranch.value = target.children[0].id;
      } else {
        el.inputParentBranch.value = preselectParentId;
      }
    }
    el.inputSubName.value = "";
    el.inputSubRegion.value = "";
    el.inputSubDesc.value = "";
    el.addModal.classList.add("open");
    setTimeout(() => el.inputSubName.focus(), 50);
  }

  function closeAddModal() {
    el.addModal.classList.remove("open");
  }

  function deleteCustomNode(nodeId) {
    const custom = loadCustomNodes().filter((item) => item.id !== nodeId);
    saveCustomNodes(custom);
    state.selectedNodeId = "root-simalungun";
    refreshAll();
    showToast("Sub-marga tambahan telah dihapus.");
  }

  // ==================== Tabs & Filters ====================
  function switchTab(tabName) {
    state.activeTab = tabName;
    el.tabs.forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    Object.entries(el.views).forEach(([key, section]) => {
      section.classList.toggle("active", key === tabName);
    });

    if (tabName === "tree") {
      requestAnimationFrame(() => fitTreeToScreen());
    }
  }

  function collapseToOverview() {
    state.collapsedIds.clear();
    state.nodeMap.forEach((node) => {
      if (node.type === "generasi") {
        state.collapsedIds.add(node.id);
      } else if (
        node.type === "cabang" &&
        node.children &&
        node.children.length > 0 &&
        node.children[0].type === "sub_marga"
      ) {
        state.collapsedIds.add(node.id);
      }
    });
  }

  function setClanFilter(clan, shouldFit = true) {
    state.activeClanFilter = clan;
    el.clanFilters.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-clan") === clan);
    });

    if (clan === "all") {
      collapseToOverview();
    } else {
      // Expand all nodes belonging to the selected clan so sub-marga are immediately visible
      state.nodeMap.forEach((node) => {
        if (node.clan === clan) {
          state.collapsedIds.delete(node.id);
        }
      });
    }

    const displayRoot = getDisplayRoot();
    state.selectedNodeId = displayRoot.id;
    renderTree();
    renderDetailPanel();
    if (shouldFit) fitTreeToScreen();
  }

  function refreshAll() {
    rebuildData();
    renderNotesAndSummary();
    renderTree();
    renderDetailPanel();
    renderDirectory();
    populateTuturSelects();
  }

  // ==================== Event Listeners & Init ====================
  function bindEvents() {
    // Tabs
    el.tabs.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    // Tree Clan Filters
    el.clanFilters.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => setClanFilter(pill.getAttribute("data-clan")));
    });

    // Directory Clan Filters
    el.dirFilters.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.dirClanFilter = pill.getAttribute("data-clan");
        el.dirFilters.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("active", p.getAttribute("data-clan") === state.dirClanFilter);
        });
        renderDirectory();
      });
    });

    // Tree Controls
    el.btnExpandAll.addEventListener("click", () => {
      state.collapsedIds.clear();
      renderTree();
      fitTreeToScreen();
      showToast("Seluruh cabang silsilah dibuka.");
    });

    el.btnCollapseBranches.addEventListener("click", () => {
      collapseToOverview();
      renderTree();
      fitTreeToScreen();
      showToast("Tampilan diringkas ke tingkat cabang utama.");
    });

    el.btnFitTree.addEventListener("click", fitTreeToScreen);
    el.btnZoomIn.addEventListener("click", () => zoomBy(1.18));
    el.btnZoomOut.addEventListener("click", () => zoomBy(0.84));

    // Tutur calculator
    el.tuturMargaA.addEventListener("change", updateTuturResult);
    el.tuturMargaB.addEventListener("change", updateTuturResult);
    el.ageGroup.querySelectorAll(".radio-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        el.ageGroup.querySelectorAll(".radio-tile").forEach((t) => t.classList.remove("active"));
        tile.classList.add("active");
        const input = tile.querySelector("input");
        if (input) input.checked = true;
        updateTuturResult();
      });
    });

    // Archive Image Zoom
    function toggleArchiveZoom() {
      const zoomed = el.archiveImage.classList.toggle("zoomed");
      el.btnToggleArchiveZoom.textContent = zoomed ? "Perkecil Gambar" : "Perbesar Gambar";
    }
    el.btnToggleArchiveZoom.addEventListener("click", toggleArchiveZoom);
    el.archiveImage.addEventListener("click", toggleArchiveZoom);

    // Add Sub-Marga Modal
    el.btnOpenAddModal.addEventListener("click", () => openAddModal());
    el.btnCloseAddModal.addEventListener("click", closeAddModal);
    el.btnCancelAddModal.addEventListener("click", closeAddModal);
    el.addModal.addEventListener("click", (evt) => {
      if (evt.target === el.addModal) closeAddModal();
    });

    el.addSubMargaForm.addEventListener("submit", (evt) => {
      evt.preventDefault();
      const parentId = el.inputParentBranch.value;
      const name = el.inputSubName.value.trim();
      const region = el.inputSubRegion.value.trim();
      const description = el.inputSubDesc.value.trim();
      if (!name || !parentId) return;

      const custom = loadCustomNodes();
      const newId = "custom-" + Date.now();
      custom.push({ id: newId, parentId, name, region, description });
      saveCustomNodes(custom);

      closeAddModal();
      refreshAll();
      focusNodeFromAnywhere(newId);
      showToast(`"${name}" berhasil ditambahkan ke silsilah.`);
    });

    // Reset Custom Nodes
    el.btnResetCustom.addEventListener("click", () => {
      const current = loadCustomNodes();
      if (current.length === 0) {
        showToast("Belum ada data tambahan pengguna untuk direset.");
        return;
      }
      if (window.confirm("Hapus semua sub-marga tambahan pengguna dan kembalikan ke data bagan asli?")) {
        localStorage.removeItem(STORAGE_KEY);
        state.selectedNodeId = "root-simalungun";
        refreshAll();
        showToast("Data dikembalikan ke bagan asli halaman 279.");
      }
    });

    // Export JSON
    el.btnExportJson.addEventListener("click", () => {
      const payload = {
        meta: state.baseData.meta,
        exportedAt: new Date().toISOString(),
        tree: state.treeData
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "silsilah-marga-simalungun.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Data silsilah berhasil diekspor (JSON).");
    });

    // Responsive Resize
    window.addEventListener("resize", () => {
      if (state.activeTab === "tree") {
        fitTreeToScreen();
      }
    });
  }

  function init() {
    rebuildData();
    collapseToOverview();
    renderNotesAndSummary();
    renderTree();
    renderDetailPanel();
    renderDirectory();
    populateTuturSelects();
    setupPanZoom();
    setupSearch();
    bindEvents();

    // Initial comfortable fit
    requestAnimationFrame(() => {
      fitTreeToScreen();
    });
  }

  init();
})();
